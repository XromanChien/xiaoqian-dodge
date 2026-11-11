import url from '../../image/premium-item-icons.png';
export const PREMIUM_ITEM_ART={key:'premium-item-icons',url};
export const PREMIUM_ITEM_FRAMES=Object.fromEntries(['teapot-helmet','bunny-band-red','bunny-band-pink','mint-cap','blue-outfit','rose-outfit','red-scarf'].map((id,i)=>[id,i]));
export function registerPremiumItemFrames(texture){
  const {width,height}=texture.getSourceImage();
  for(const [id,i] of Object.entries(PREMIUM_ITEM_FRAMES)){
    const x=Math.round(i%3*width/3), y=Math.round(Math.floor(i/3)*height/3);
    texture.add(id,0,x,y,Math.round((i%3+1)*width/3)-x,Math.round((Math.floor(i/3)+1)*height/3)-y);
  }
}
