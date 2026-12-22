import { supabase, leaderboardConfigured } from './supabaseClient.js';
export { leaderboardConfigured } from './supabaseClient.js';

const CHARACTER_NAMES = new Map([
  ['xiaoqian', '小錢'],
  ['kaka', '咔咔'],
  ['laifu', '賴斧'],
]);

export function leaderboardCharacterName(id) {
  return CHARACTER_NAMES.get(id) ?? '-';
}

const missingRpc = error => ['PGRST202', '42883'].includes(error?.code);
class CharacterLeaderboardUnavailable extends Error {}

export function normalizePlayerName(value) {
  const name = String(value ?? '').normalize('NFKC').trim().replace(/\s+/g, ' ');
  if (!name || [...name].length > 16 || /[\p{Cc}\p{Cf}<>]/u.test(name)) {
    throw new Error('請輸入 1～16 字姓名，不能含控制字元或 < >。');
  }
  return name;
}
async function withRequest(action, signal) {
  if (!leaderboardConfigured) throw new Error('線上排行榜尚未開通，請稍後再試。');
  const controller = new AbortController();
  const abort = () => controller.abort();
  if (signal?.aborted) controller.abort();
  signal?.addEventListener('abort', abort, { once: true });
  const timer = setTimeout(abort, 12000);
  try {
    return await action(controller.signal);
  } catch (error) {
    if (signal?.aborted) throw error;
    if (controller.signal.aborted) throw new Error('連線逾時，請重試；同一局不會重複登錄。');
    if (error instanceof CharacterLeaderboardUnavailable) throw error;
    throw new Error('排行榜暫時無法連線，請確認網路後重試。');
  } finally {
    clearTimeout(timer); signal?.removeEventListener('abort', abort);
  }
}
export function fetchLeaderboard(signal) {
  return withRequest(async requestSignal => {
    let response = await supabase.rpc('get_coin_leaderboard_v2').abortSignal(requestSignal);
    if (missingRpc(response.error)) {
      response = await supabase.rpc('get_coin_leaderboard').abortSignal(requestSignal);
    }
    if (response.error) throw response.error;
    return response.data ?? [];
  }, signal);
}
export function submitRun(result, playerName, signal) {
  playerName = normalizePlayerName(playerName);
  const coins = result.coinsEarned; // 本局金幣，不是累積錢包金幣。
  if (!Number.isSafeInteger(coins) || coins < 0 || coins > 1000000) throw new Error('本局金幣資料無效。');
  // ResultScene normally creates this ID. Keep it unchanged for retries/back navigation.
  result.runId ??= crypto.randomUUID();
  return withRequest(async requestSignal => {
    const params = {
      p_run_id: result.runId,
      p_player_name: '×10 ' + playerName,
      p_coins: coins,
    };
    const characterId = result.characterId;
    if (!CHARACTER_NAMES.has(characterId)) throw new CharacterLeaderboardUnavailable('本局缺少角色資料，請重新開始一局。');
    const { error } = await supabase.rpc('submit_coin_run_v2', {
      ...params, p_character_id: characterId,
    }).abortSignal(requestSignal);
    if (missingRpc(error)) throw new CharacterLeaderboardUnavailable('排行榜後台尚未開通角色登錄。請保留此頁，稍後重新登錄。');
    if (error) throw error;
  }, signal);
}
