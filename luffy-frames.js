/* Supply authorized anime frames through assets/luffy/frames.json. */
(() => {
  let images = [], ready = false;
  fetch('assets/luffy/frames.json').then(r => { if (!r.ok) throw Error('No frame sequence'); return r.json(); }).then(async manifest => {
    if (!Array.isArray(manifest.frames) || !manifest.frames.length) return;
    const loaded = await Promise.all(manifest.frames.map(path => new Promise(resolve => {
      const img = new Image();
      img.onload = () => resolve(img);
      img.onerror = () => resolve(null);
      img.src = new URL(path, new URL('assets/luffy/', document.baseURI)).href;
    })));
    if (loaded.every(Boolean)) { images = loaded; ready = true; }
  }).catch(() => {});
  window.drawLuffyFrame = (ctx,w,h,p) => {
    if (!ready) return false;
    const index = Math.round(Math.max(0,Math.min(1,p/.82))*(images.length-1));
    const img = images[index];
    const scale = Math.min(w/img.naturalWidth,h/img.naturalHeight);
    ctx.fillStyle='#071827';ctx.fillRect(0,0,w,h);
    ctx.drawImage(img,(w-img.naturalWidth*scale)/2,(h-img.naturalHeight*scale)/2,img.naturalWidth*scale,img.naturalHeight*scale);
    return true;
  };
})();