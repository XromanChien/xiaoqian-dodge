import Phaser from 'phaser';
import { artBackground } from '../ui/artUi.js';
import { neonButton } from '../ui/neonButton.js';
import { primaryButton } from '../ui/navigationUi.js';

export default class MenuScene extends Phaser.Scene {
  constructor() { super('MenuScene'); }
  create() {
    artBackground(this, 'menu-art');
    this.add.text(360, 1030, '小錢自用版 · 金幣 ×10', {
      fontSize: '30px', color: '#ffdd65', backgroundColor: '#102347', padding: { x: 18, y: 8 },
    }).setOrigin(0.5).setDepth(100);

    primaryButton(this, {name:'open-character', y:1141, label:'角色選擇 ▶',
      action:()=>this.scene.start('CharacterScene')});
    neonButton(this, {name:'open-leaderboard', x:360, y:1230, width:360, height:76,
      label:'排行榜', fontSize:28, tone:'blue', action:()=>this.scene.start('LeaderboardScene')});
  }
}

