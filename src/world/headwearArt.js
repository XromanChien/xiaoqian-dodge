// Shared geometry for the dressing-room card and both characters' cosmetic layer.
export function drawNovelHeadwear(g, x, y, w, item) {
  if (item.id === 'teapot-helmet') {
    // Reference: brushed silver kettle, raised black carry grip and red padding.
    const polygon=(points,color)=>g.fillStyle(color).fillPoints(points.map(([px,py])=>({x:x+px*w,y:y+py*w})),true);
    g.lineStyle(w*.035,0x8d9ca4).beginPath().arc(x,y-w*.30,w*.46,Math.PI,Math.PI*2).strokePath();
    g.lineStyle(w*.014,0xf3f7f8).beginPath().arc(x,y-w*.30,w*.435,Math.PI,Math.PI*2).strokePath();
    g.fillStyle(0x202934).fillRoundedRect(x-w*.34,y-w*.81,w*.68,w*.13,w*.035);
    g.lineStyle(w*.018,0x59646d).lineBetween(x-w*.29,y-w*.785,x+w*.29,y-w*.785);
    polygon([[.35,.12],[.54,.06],[.67,-.18],[.77,-.30],[.88,-.32],[.78,-.38],[.64,-.28],[.51,-.06],[.36,-.02]],0xa2afb5);
    g.lineStyle(w*.025,0xf0f5f6).lineBetween(x+w*.54,y-w*.02,x+w*.71,y-w*.25);
    g.fillStyle(0x596775).fillEllipse(x,y+w*.03,w*1.06,w*.76);
    g.fillStyle(0xcbd7dc).fillEllipse(x,y-w*.02,w*1.02,w*.73);
    g.fillStyle(0xeaf1f4).fillEllipse(x-w*.13,y-w*.13,w*.70,w*.40);
    g.fillStyle(0xffffff,.35).fillEllipse(x-w*.20,y-w*.17,w*.42,w*.25);
    g.fillStyle(0x9fadb5).fillEllipse(x,y-w*.38,w*.57,w*.13);
    g.fillStyle(0xf0f4f3).fillEllipse(x,y-w*.41,w*.56,w*.09);
    g.fillStyle(0x28343c).fillEllipse(x,y-w*.48,w*.14,w*.10);
    g.fillStyle(0x691c2c).fillEllipse(x,y+w*.29,w*1.02,w*.20);
    g.fillStyle(0xce4353).fillEllipse(x,y+w*.27,w*.91,w*.13);
    g.lineStyle(w*.025,0xe9f0f3).lineBetween(x-w*.45,y+w*.21,x+w*.45,y+w*.21);
    for(const side of [-1,1]){
      g.fillStyle(0x8d9a9c).fillCircle(x+side*w*.37,y+w*.03,w*.025);
      g.fillStyle(0xf6eed2).fillCircle(x+side*w*.37,y+w*.025,w*.013);
    }
    return true;
  }
  if (item.id === 'bunny-band-red' || item.id === 'bunny-band-pink') {
    // Raised ears, leaving the face and hair visible below the band.
    g.lineStyle(w*.12,item.color).beginPath().arc(x,y+w*.15,w*.47,Math.PI,Math.PI*2).strokePath();
    for (const side of [-1,1]) {
      g.fillStyle(item.color).fillEllipse(x+side*w*.28,y-w*.59,w*.25,w*.92);
      g.fillStyle(item.id==='bunny-band-red'?0xff9aab:0xffe3ef).fillEllipse(x+side*w*.28,y-w*.60,w*.12,w*.64);
      g.fillStyle(0xffffff,.6).fillEllipse(x+side*w*.31,y-w*.81,w*.04,w*.18);
    }
    return true;
  }
  return false;
}
