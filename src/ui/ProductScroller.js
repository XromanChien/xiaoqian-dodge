import Phaser from 'phaser';

// Product-only scrolling: taps activate on release; drags never purchase.
export default class ProductScroller {
  constructor(scene, { top=770, bottom=1160, contentHeight, offset=0 }) {
    this.scene=scene; this.top=top; this.bottom=bottom; this.max=Math.max(0,contentHeight-(bottom-top));
    this.container=scene.add.container(0,0); this.buttons=[]; this.gesture=null;
    this.clip=scene.make.graphics({add:false}).fillStyle(0xffffff).fillRect(12,top,696,bottom-top);
    this.mask=this.clip.createGeometryMask(); this.container.setMask(this.mask);
    this.track=scene.add.graphics();
    this.down=p=>{if(this.inside(p)&&!this.gesture)this.gesture={id:p.id,x:p.x,y:p.y,last:p.y,dragged:false};};
    this.move=p=>{const g=this.gesture;if(!g||p.id!==g.id)return;
      if(Math.hypot(p.x-g.x,p.y-g.y)>12)g.dragged=true;
      if(g.dragged)this.setOffset(this.offset+g.last-p.y);
      g.last=p.y;
    };
    this.up=p=>{const g=this.gesture;this.gesture=null;if(!g||p.id!==g.id||g.dragged||!this.inside(p)||Math.hypot(p.x-g.x,p.y-g.y)>12)return;
      const target=this.buttons.find(b=>b.enabled&&Math.abs(p.x-b.x)<=b.width/2&&Math.abs(p.y+this.offset-b.y)<=b.height/2);
      target?.action();
    };
    this.cancel=()=>{this.gesture=null;};
    this.wheel=(p,objects,dx,dy)=>{if(this.inside(p)){if(this.gesture)this.gesture.dragged=true;this.setOffset(this.offset+dy);}};
    scene.input.on('pointerdown',this.down);scene.input.on('pointermove',this.move);scene.input.on('pointerup',this.up);
    scene.input.on('pointerupoutside',this.cancel);scene.input.on('gameout',this.cancel);scene.input.on('wheel',this.wheel);
    scene.events.once(Phaser.Scenes.Events.SHUTDOWN,()=>this.destroy());this.setOffset(offset);
  }
  inside(p){return p.x>=12&&p.x<=708&&p.y>=this.top&&p.y<=this.bottom;}
  add(objects){this.container.add(objects);}
  setOffset(value){this.offset=Phaser.Math.Clamp(value,0,this.max);this.container.y=-this.offset;
    this.track.clear();if(!this.max)return;
    const h=this.bottom-this.top, thumb=Math.max(42,h*h/(h+this.max));
    this.track.fillStyle(0x071a36,.6).fillRoundedRect(710,this.top,5,h,2);
    this.track.fillStyle(0x76e5ff,.85).fillRoundedRect(710,this.top+(h-thumb)*this.offset/this.max,5,thumb,2);
  }
  destroy(){const i=this.scene.input;i.off('pointerdown',this.down);i.off('pointermove',this.move);i.off('pointerup',this.up);i.off('pointerupoutside',this.cancel);i.off('gameout',this.cancel);i.off('wheel',this.wheel);this.container.clearMask();this.mask.destroy();this.clip.destroy();this.gesture=null;}
}
