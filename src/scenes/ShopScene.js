import { playButtonSound } from '../audio/buttonSounds.js';
import Phaser from 'phaser';
import ProductScroller from '../ui/ProductScroller.js';
import { primaryButton } from '../ui/navigationUi.js';
import { neonButton } from '../ui/neonButton.js';
import { COSTUMES, getCostume, getCostumePrice, ownsCostume } from '../data/costumes.js';
import { getCostumeArt, hasCostumeArt } from '../data/costumeArt.js';
import { loadProfile, purchaseCostume, equipCostume } from '../storage/profileStorage.js';
import { createCharacterAppearance } from '../world/characterAppearance.js';
const FONT = 'system-ui, Microsoft JhengHei';
export default class ShopScene extends Phaser.Scene {
  constructor() { super('ShopScene'); }
  text(x,y,text,size=24,color='#ffffff') { return this.add.text(x,y,text,{fontFamily:FONT,fontSize:size+'px',color,align:'center'}).setOrigin(.5); }
  button(name,x,y,w,h,label,action,tone='blue',disabled=false) {
    return neonButton(this,{name,x,y,width:w,height:h,label,action,disabled,hitHeight:h,tone,fontSize:h<55?21:24});
  }
  create({scrollOffset=0,message='',previewId}={}) {
    this.profile=loadProfile();
    this.previewId=getCostume(previewId)?.id ?? this.profile.costumeId ?? 'default';
    this.add.image(360,640,'shop-background','__BASE').setDisplaySize(720,1280);
    this.button('back-character',76,47,140,65,'‹ 選角色',()=>this.scene.start('CharacterScene'));
    this.add.graphics().fillStyle(0x061e50,.92).fillRoundedRect(496,25,204,50,22).lineStyle(2,0x4fdcff).strokeRoundedRect(496,25,204,50,22);
    this.text(598,50,'金幣 '+this.profile.totalCoins,24,'#ffe16b');
    if (this.profile.character === 'laifu') {
      this.showLaifuDressingRoom();
      return;
    }
    this.preview=createCharacterAppearance(this,{...this.profile,costumeId:this.previewId}).setPosition(315,625).setScale(1.8);
    this.preview.setRunFrame(0);
    this.add.graphics().fillStyle(0x071d4c,.9).fillRoundedRect(472,255,225,325,20).lineStyle(2,0x66dfff).strokeRoundedRect(472,255,225,325,20);
    this.text(585,279,this.profile.character==='kaka'?'咔咔':'小錢',32,'#ffe16b');
    const actual=getCostume(this.profile.costumeId);
    this.text(585,322,'實際裝備',20,'#bdefff');
    this.text(585,358,actual?.name??'舊版自由搭配',21).setWordWrapWidth(195);
    this.text(585,413,this.previewId===this.profile.costumeId?'目前展示':'正在試穿（未裝備）',19,'#ffe16b');
    this.text(585,454,getCostume(this.previewId).name,21).setWordWrapWidth(195);
    this.text(585,531,'試穿不扣金幣\n開局採實際裝備',17,'#bdefff');
    if(!this.isReady(this.previewId))this.text(300,430,'此造型素材尚未就緒',22,'#ffe16b');
    const hint=this.profile.costumeId===null?'舊道具已保留，請先選擇並裝備整套造型。':'整套造型 · 點圖片或「試穿」可免費預覽';
    this.add.graphics().fillStyle(0x061e50,.92).fillRoundedRect(22,655,676,50,18);
    this.notice=this.text(360,680,message||hint,20,'#e1f7ff').setWordWrapWidth(650);
    this.text(360,736,'整套造型 · 依需付金幣排序',23,'#ffe16b');
    const choices=[...COSTUMES].sort((a,b)=>getCostumePrice(this.profile,a.id)-getCostumePrice(this.profile,b.id));
    this.products=new ProductScroller(this,{contentHeight:Math.ceil(choices.length/2)*300,offset:scrollOffset});
    choices.forEach((costume,i)=>{
      const before=new Set(this.children.list);
      this.costumeCard(costume,i);
      this.products.add(this.children.list.filter(object=>!before.has(object)));
    });
    primaryButton(this,{name:'start-game',y:1224,label:'開始遊戲 ▶',sound:false,action:()=>{
      if(!this.profile.costumeId){playButtonSound(this);this.notice.setText('請先裝備一套造型，原持有道具仍保留。');return;}
      if(!this.isReady(this.profile.costumeId)){playButtonSound(this);this.notice.setText('目前裝備素材尚未就緒，請先裝備預設造型。');return;}
      playButtonSound(this,'start');
      this.scene.start('GameScene');
    }});
  }
  showLaifuDressingRoom() {
    const figure = this.add.image(340, 665, 'laifu-shop').setOrigin(.5, 1);
    figure.setScale(430 / figure.height);
    this.add.graphics().fillStyle(0x0c2350, 0.96).fillRoundedRect(474, 279, 220, 206, 20)
      .lineStyle(2, 0x48e5ff).strokeRoundedRect(474, 279, 220, 206, 20)
      .fillStyle(0x0c2350, 0.96).fillRoundedRect(45, 795, 630, 253, 23)
      .lineStyle(2, 0x48e5ff).strokeRoundedRect(45, 795, 630, 253, 23);
    this.text(584, 330, '賴斧', 40, '#ffe16b');
    this.text(584, 402, '預設造型', 24, '#e1f7ff');
    this.text(360, 884, '暫未開放', 48, '#ffe16b');
    this.text(360, 968, '無適合尺寸', 25, '#e1f7ff');
    primaryButton(this, { name: 'start-game', y: 1224, label: '開始遊戲 ▶', sound: false, action: () => {
      playButtonSound(this, 'start');
      this.scene.start('GameScene');
    } });
  }
  isReady(id) { return id==='default'||hasCostumeArt(this,this.profile.character,id); }
  restartWith(message='',previewId=this.previewId) {
    this.scene.restart({scrollOffset:this.products.offset,previewId,message});
  }
  costumeCard(costume,index) {
    const x=185+(index%2)*350,top=780+Math.floor(index/2)*300;
    const equipped=this.profile.costumeId===costume.id,selected=this.previewId===costume.id;
    this.add.graphics().fillStyle(0x102a69,.94).fillRoundedRect(x-158,top,316,280,18)
      .lineStyle(selected?4:2,equipped?0xffdf67:0x62baff).strokeRoundedRect(x-158,top,316,280,18);
    const ready=this.isReady(costume.id), art=getCostumeArt(this.profile.character,costume.id);
    if(ready&&art){
      const picture=this.add.image(x,top+73,art.key,'0');picture.setScale(126/picture.height);
    }else if(costume.id==='default'){
      const figure=createCharacterAppearance(this,{...this.profile,costumeId:'default'}).setPosition(x,top+135).setScale(.55);
      figure.setRunFrame(0);
    }else this.text(x,top+73,'素材準備中',21,'#bdefff');
    this.text(x,top+150,costume.name,23);
    const owned=ownsCostume(this.profile,costume.id),price=getCostumePrice(this.profile,costume.id);
    this.text(x,top+177,owned?'已擁有':(price<costume.price?'補差額 ':'')+price.toLocaleString()+' 金幣',20,'#ffe16b');
    const preview=()=>{playButtonSound(this);this.restartWith('',costume.id);};
    // Scroller resolves release taps so scrolling never purchases or switches a preview.
    this.products.buttons.push({x,y:top+73,width:290,height:135,enabled:true,action:preview});
    const tryZone=this.button('try-'+costume.id,x,top+213,272,44,selected?'正在展示':'試穿',preview);
    tryZone.removeInteractive();
    this.products.buttons.push({x,y:top+213,width:272,height:44,enabled:true,action:preview});
    const enabled=ready&&!equipped&&(owned||this.profile.totalCoins>=price);
    const action=()=>{
      const result=owned?equipCostume(costume.id):purchaseCostume(costume.id);
      playButtonSound(this,result.ok?'confirm':'tap');
      this.restartWith(result.ok?(owned?'已裝備 '+costume.name:'已購買，請點「裝備」穿上。'):result.message,costume.id);
    };
    const label=equipped?'✓ 裝備中':!ready?'素材準備中':owned?'裝備':this.profile.totalCoins<price?'金幣不足':'購買';
    const buyZone=this.button('costume-'+costume.id,x,top+257,272,44,label,action,'gold',!enabled);
    buyZone.removeInteractive();
    this.products.buttons.push({x,y:top+257,width:272,height:44,enabled,action});
  }
  update(time) { this.preview?.setRunFrame(Math.floor(time/180)%4); }
}
