// Isolate each connected painted body before packing; adjacent hands never leak into a frame.
export function prepareBearAtlas(scene, key, definitions) {
  const cleanKey = key + '-isolated';
  if (scene.textures.exists(cleanKey)) return cleanKey;
  const image = scene.textures.get(key).getSourceImage();
  const source = document.createElement('canvas'); source.width=image.width; source.height=image.height;
  const context=source.getContext('2d',{willReadFrequently:true}); context.drawImage(image,0,0);
  const rgba=context.getImageData(0,0,image.width,image.height), w=image.width,h=image.height;
  const labels=new Int32Array(w*h),queue=new Int32Array(w*h);let label=0;const counts=[0];
  for(let seed=0;seed<w*h;seed++) { if(labels[seed]||rgba.data[seed*4+3]<128)continue;
    label++;let head=0,tail=1;queue[0]=seed;labels[seed]=label;
    while(head<tail){const n=queue[head++],x=n%w,y=Math.floor(n/w);
      for(const next of [x?n-1:-1,x<w-1?n+1:-1,y?n-w:-1,y<h-1?n+w:-1])if(next>=0&&!labels[next]&&rgba.data[next*4+3]>=128){labels[next]=label;queue[tail++]=next;}}
    counts[label]=tail;
  }
  const rects=definitions.flatMap(art=>art.rects),cw=Math.max(...rects.map(r=>r[2])),ch=Math.max(...rects.map(r=>r[3]));
  const output=scene.textures.createCanvas(cleanKey,cw*4,ch*Math.ceil(rects.length/4));const ctx=output.context;
  for(const art of definitions) for(let i=0;i<8;i++){
    const [x0,y0,rw,rh]=art.rects[i], freq=new Map();
    for(let y=0;y<rh;y++)for(let x=0;x<rw;x++){const id=labels[(y+y0)*w+x+x0];if(id)freq.set(id,(freq.get(id)||0)+1)}
    const main=[...freq].sort((a,b)=>b[1]-a[1])[0]?.[0];if(!main)throw Error('Missing painted body');
    const pixels=ctx.createImageData(rw,rh);
    for(let y=0;y<rh;y++)for(let x=0;x<rw;x++){const sx=x+x0,sy=y+y0,n=sy*w+sx;let keep=labels[n]===main;
      if(!labels[n])for(let yy=Math.max(0,sy-2);!keep&&yy<=Math.min(h-1,sy+2);yy++)for(let xx=Math.max(0,sx-2);xx<=Math.min(w-1,sx+2);xx++)if(labels[yy*w+xx]===main){keep=true;break}
      if(keep)pixels.data.set(rgba.data.subarray(n*4,n*4+4),(y*rw+x)*4);
    }
    const frame=(art.startFrame??0)+i,dx=frame%4*cw,dy=Math.floor(frame/4)*ch;ctx.putImageData(pixels,dx,dy);output.add(String(frame),0,dx,dy,rw,rh);
  }
  output.refresh();return cleanKey;
}
