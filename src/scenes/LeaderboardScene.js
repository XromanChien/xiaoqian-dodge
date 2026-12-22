import { playButtonSound } from '../audio/buttonSounds.js';
import Phaser from 'phaser';
import { bankCoins } from '../storage/coinStorage.js';
import { fetchLeaderboard, submitRun, normalizePlayerName, leaderboardConfigured, leaderboardCharacterName } from '../services/leaderboard.js';

export default class LeaderboardScene extends Phaser.Scene {
  constructor() { super('LeaderboardScene'); }
  create({ result } = {}) {
    this.result = result;
    this.controller = new AbortController();
    this.busy = false;
    this.cameras.main.setBackgroundColor('#101d30');
    const panel = document.createElement('section');
    panel.className = 'leaderboard-panel';
    panel.innerHTML = `<h1>金幣排行榜</h1><p class="lb-subtitle">全球前 100 名 · 依每局金幣由高到低排序</p>
      <p class="lb-run"></p><form><label for="lb-name">玩家姓名</label><div class="lb-entry"><input id="lb-name" autocomplete="nickname" placeholder="輸入姓名（最多16字）" maxlength="32" required><button type="submit">登錄本局</button></div></form>
      <p class="lb-note">要登錄排行榜，金幣才會記錄在你的遊戲中喔！<br>公開榜姓名前會加上「×10 」，每局可登錄一次。</p>
      <p class="lb-status" role="status" aria-live="polite"></p>
      <div class="lb-scroll"><table><thead><tr><th>名次</th><th>玩家</th><th class="lb-character">角色</th><th>金幣</th></tr></thead><tbody></tbody></table></div>
      <div class="lb-actions"><button class="lb-refresh">重新整理</button><button class="lb-back">返回本局統計</button><button class="lb-home">回主畫面</button></div>`;
    const layout = document.createElement('div');
    layout.className = 'lb-layout';
    layout.append(...panel.childNodes);
    panel.append(layout);
    this.panel = panel;
    this.status = panel.querySelector('.lb-status');
    this.form = panel.querySelector('form');
    this.input = panel.querySelector('input');
    this.submitButton = this.form.querySelector('button');
    this.refreshButton = panel.querySelector('.lb-refresh');
    panel.querySelector('.lb-run').textContent = result ? `${leaderboardCharacterName(result.characterId)} · 本局取得 ${result.coinsEarned} 金幣` : '無可登錄的本局紀錄';
    this.input.value = result?.leaderboardName || '小錢';
    this.submitButton.disabled = !result || result.coinsSaved || (!result.leaderboardSubmitted && !leaderboardConfigured);
    if (result?.leaderboardSubmitted) this.submitButton.textContent = result.coinsSaved ? '已入帳' : '重試入帳';
    this.form.onsubmit = event => { event.preventDefault(); playButtonSound(this); this.submit(); };
    this.refreshButton.onclick = () => { playButtonSound(this); this.refresh(); };
    const backButton = panel.querySelector('.lb-back');
    backButton.hidden = !result;
    panel.querySelector('.lb-home').onclick = () => { playButtonSound(this); this.scene.start('MenuScene'); };
    backButton.onclick = () => {
      playButtonSound(this);
      return result ? this.scene.start('ResultScene', this.result) : this.scene.start('MenuScene');
    };
    if (!result) {
      this.form.hidden = true;
      panel.querySelector('.lb-run').hidden = true;
      panel.querySelector('.lb-note').hidden = true;
    }
    this.add.dom(360, 640, panel);
    this.events.once(Phaser.Scenes.Events.SHUTDOWN, () => {
      this.controller.abort();
      this.form.onsubmit = null;
      this.refreshButton.onclick = null;
      panel.querySelector('.lb-back').onclick = null;
      panel.querySelector('.lb-home').onclick = null;
      panel.remove();
    });
    this.refresh();
  }
  async refresh(successMessage) {
    if (this.busy) return;
    this.busy = true; this.refreshButton.disabled = true;
    this.status.textContent = '正在讀取排名…';
    try {
      const rows = await fetchLeaderboard(this.controller.signal);
      if (this.controller.signal.aborted) return;
      const body = this.panel.querySelector('tbody'); body.replaceChildren();
      for (const row of rows) {
        const tr = document.createElement('tr');
        for (const value of [row.rank, row.player_name, leaderboardCharacterName(row.character_id), row.coins]) {
          const td = document.createElement('td'); td.textContent = String(value); tr.append(td);
        }
        body.append(tr);
      }
      this.status.textContent = successMessage ?? (rows.length ? '已更新最新排名' : '目前還沒有紀錄，成為第一位挑戰者！');
    } catch (error) {
      if (!this.controller.signal.aborted) this.status.textContent = successMessage ? successMessage + '，排行更新失敗。' : error.message;
    } finally {
      this.busy = false; this.refreshButton.disabled = false;
    }
  }
  async submit() {
    const result = this.result;
    if (this.busy || !result || result.coinsSaved || (!result.leaderboardSubmitted && !leaderboardConfigured)) return;
    if (!result.leaderboardSubmitted) {
      try { result.leaderboardName = normalizePlayerName(this.input.value); }
      catch (error) { this.status.textContent = error.message; return; }
    }
    const navigation = this.panel.querySelectorAll('.lb-back, .lb-home');
    navigation.forEach(button => { button.disabled = true; });
    this.busy = true; this.submitButton.disabled = true; this.refreshButton.disabled = true;
    const signal = this.controller.signal;
    this.status.textContent = result.leaderboardSubmitted ? '正在存入金幣…' : '正在登錄本局…';
    try {
      if (!result.leaderboardSubmitted) {
        await submitRun(result, result.leaderboardName, signal);
        result.leaderboardSubmitted = true;
      }
      result.coinsSaved = bankCoins(result.coinsEarned).saved;
      if (signal.aborted) return;
      this.submitButton.textContent = result.coinsSaved ? '已入帳' : '重試入帳';
      if (!result.coinsSaved) {
        this.status.textContent = '本局已登錄，但瀏覽器無法儲存金幣。請確認儲存設定後重試入帳。';
        return;
      }
      this.busy = false;
      await this.refresh('登錄成功，本局金幣已存入錢包');
    } catch (error) {
      if (!signal.aborted) this.status.textContent = error.message;
    } finally {
      if (!signal.aborted) {
        this.busy = false; this.refreshButton.disabled = false;
        this.submitButton.disabled = result.coinsSaved;
        navigation.forEach(button => { button.disabled = false; });
      }
    }
  }
}
