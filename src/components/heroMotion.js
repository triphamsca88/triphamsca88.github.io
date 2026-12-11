// Photographic water animation from the approved standalone hero preview.
// Coordinates belong to the 1821 x 864 source photo. Ship, quay and graphics
// are excluded from the water mask; only the water texture flows backwards.
const W = 1821
const H = 864
const smooth=x=>{x=Math.max(0,Math.min(1,x));return x*x*(3-2*x)};
function bitmap(){const c=document.createElement('canvas');c.width=W;c.height=H;return c}
function path(ctx,pts){ctx.beginPath();pts.forEach((p,i)=>i?ctx.lineTo(...p):ctx.moveTo(...p));ctx.closePath()}
function maskForIcon(index){
 const c=bitmap(),x=c.getContext('2d');x.strokeStyle=x.fillStyle='white';x.lineCap=x.lineJoin='round';
 const defs=[
  {circle:[866,180,56],line:[[961,281],[921,281],[869,228]],arc:true},
  {circle:[1531,256,57],line:[[1220,369],[1271,319],[1390,319],[1433,279],[1484,279]],node:[1312,319]},
  {circle:[866,443,57],line:[[1091,478],[968,478],[935,447],[915,447]]},
  {circle:[977,646,58],line:[[1248,556],[1144,646],[1039,646]],node:[1144,646]},
  {circle:[1596,621,64],line:[[1388,617],[1415,631],[1466,631],[1483,616],[1526,616]]}
 ];
 const d=defs[index];x.beginPath();x.arc(...d.circle,0,Math.PI*2);x.fill();x.lineWidth=10;x.beginPath();d.line.forEach((p,i)=>i?x.lineTo(...p):x.moveTo(...p));x.stroke();
 x.beginPath();x.arc(...d.line[0],11,0,Math.PI*2);x.fill();if(d.node){x.beginPath();x.arc(...d.node,10,0,Math.PI*2);x.fill()}
 if(d.arc){x.lineWidth=5;x.beginPath();x.moveTo(912,217);x.bezierCurveTo(1000,131,1107,132,1210,184);x.stroke()}
 const f=bitmap(),fx=f.getContext('2d');fx.filter='blur(1.5px)';fx.drawImage(c,0,0);return f;
}
function waterMask(icons){
 const c=bitmap(),x=c.getContext('2d');x.fillStyle='white';
 // Only open water. The quay, cranes, skyline and all land stay outside this mask.
 path(x,[[660,140],[1070,140],[1135,169],[1136,215],[1821,494],[1821,864],[610,864],[650,400]]);x.fill();
 x.globalCompositeOperation='destination-out';x.lineJoin='round';x.lineWidth=18;x.strokeStyle=x.fillStyle='black';
 // Protected ship silhouette, including masts, containers, bow and railings.
 path(x,[[972,207],[1030,204],[1047,228],[1089,248],[1107,276],[1107,309],[1175,332],[1245,356],[1290,392],[1341,408],[1389,450],[1396,478],[1393,502],[1419,535],[1421,569],[1408,601],[1397,628],[1384,655],[1373,674],[1393,702],[1384,719],[1352,716],[1315,696],[1260,666],[1195,628],[1135,584],[1083,537],[1021,478],[979,425],[946,369],[932,330],[934,305],[960,302],[972,271]]);x.fill();x.stroke();
 icons.forEach(i=>x.drawImage(i,0,0));
 const feather=bitmap(),f=feather.getContext('2d');f.filter='blur(4px)';f.drawImage(c,0,0);return feather;
}
function dataPhoto(clean){
 const c=bitmap(),x=c.getContext('2d');x.drawImage(clean,0,0);
 x.strokeStyle='#f0f7f5';x.lineWidth=2.6;x.lineCap=x.lineJoin='round';
 const line=pts=>{x.beginPath();pts.forEach((p,i)=>i?x.lineTo(...p):x.moveTo(...p));x.stroke()};
 const shape=d=>x.stroke(new Path2D(d));
 const ring=(cx,cy,r)=>{x.save();x.lineWidth=3;x.strokeStyle='#e1ebeb';x.globalAlpha=.8;x.setLineDash([r*1.40,7]);x.beginPath();x.arc(cx,cy,r,0,Math.PI*2);x.stroke();x.globalAlpha=1;x.strokeStyle='#8ff1e6';x.setLineDash([]);for(const a of [-2.95,-1.05,1.15]){x.beginPath();x.arc(cx,cy,r,a,a+.86);x.stroke()}x.restore()};
 const node=(cx,cy)=>{x.save();x.shadowBlur=10;x.shadowColor='#7ffff1';x.fillStyle='#76e7dc';x.beginPath();x.arc(cx,cy,7,0,Math.PI*2);x.fill();x.shadowBlur=0;x.fillStyle='#f0ffff';x.beginPath();x.arc(cx,cy,3.5,0,Math.PI*2);x.fill();x.restore()};
 x.save();x.globalAlpha=.25;x.lineWidth=1.3;shape('M912 217 C1000 131 1107 132 1210 184');x.restore();
 line([[961,281],[921,281],[869,228]]);line([[1220,369],[1271,319],[1390,319],[1433,279],[1484,279]]);line([[1091,478],[968,478],[935,447],[915,447]]);line([[1248,556],[1144,646],[1039,646]]);line([[1388,617],[1415,631],[1466,631],[1483,616],[1526,616]]);
 ring(866,180,51);ring(1531,256,52);ring(866,443,52);ring(977,646,53);ring(1596,621,59);
 // Cloud and database.
 shape('M859 188 H844 C831 188 831 171 841 169 C840 153 855 149 863 159 C871 151 883 158 883 166 C898 164 903 184 890 188');
 x.beginPath();x.ellipse(879,180,15,5,0,0,Math.PI*2);x.stroke();shape('M864 180 V203 C865 211 893 211 894 203 V180 M864 188 C868 195 890 195 894 188 M864 196 C868 203 890 203 894 196');
 // Warehouse.
 shape('M1499 241 L1531 227 L1563 241 M1505 239 V276 H1557 V239 M1520 276 V248 H1542 V276 M1511 267 H1519 M1543 267 H1551 M1525 253 H1537 M1531 253 V263 M1525 263 H1537 M1525 263 V275 M1537 263 V275 M1496 278 H1566');
 // Analytics chart.
 shape('M839 466 H891 M844 458 V449 H850 V458 M858 458 V439 H864 V458 M872 458 V444 H878 V458 M885 458 V426 H891 V458 M842 440 L855 427 L867 435 L886 416 M875 416 H887 V428');
 // Location pin.
 shape('M977 660 C970 650 959 637 959 629 C959 605 995 605 995 629 C995 637 984 650 977 660 Z');x.beginPath();x.arc(977,629,8,0,Math.PI*2);x.stroke();shape('M964 655 C941 660 946 672 977 672 C1008 672 1013 660 990 655 M963 664 C969 667 986 667 992 664');
 // Road transport.
 shape('M1558 636 V606 H1613 V636 H1558 M1563 630 H1608 V611 H1563 Z M1619 636 V615 H1631 L1641 627 V636 H1634 M1613 636 H1620 M1571 636 H1606 M1623 620 H1629 L1636 628 H1623 Z');x.beginPath();x.arc(1567,640,5,0,Math.PI*2);x.stroke();x.beginPath();x.arc(1628,640,5,0,Math.PI*2);x.stroke();
 [[961,281],[1312,319],[1091,478],[1144,646],[1388,617]].forEach(p=>node(...p));
 return c;
}

/** Start one entrance sequence per mount, and return complete cleanup. */
export function startHeroMotion(canvas, imageUrl) {
  let disposed = false
  let initialized = false
  let inView = true
  let request = 0
  let elapsed = 0
  let last = 0
  let lastPaint = -Infinity
  let draw
  const image = new Image()

  function stop() {
    cancelAnimationFrame(request)
    request = 0
  }

  function sync() {
    stop()
    if (disposed || !initialized || !inView || document.hidden) return
    last = performance.now()
    request = requestAnimationFrame(tick)
  }

  function tick(now) {
    if (disposed) return
    elapsed += Math.min((now - last) / 1000, 0.1)
    last = now
    if (now - lastPaint >= 1000 / 30) {
      draw(elapsed)
      lastPaint = now
    }
    request = requestAnimationFrame(tick)
  }

  const observer = typeof IntersectionObserver === 'function'
    ? new IntersectionObserver(([entry]) => { inView = entry.isIntersecting; sync() })
    : null
  observer?.observe(canvas)
  document.addEventListener('visibilitychange', sync)

  image.onload = () => {
    if (disposed) return
    const ctx = canvas.getContext('2d', { alpha: false })
    if (!ctx) return
    const icons = Array.from({ length: 5 }, (_, i) => maskForIcon(i))
    const withIcons = dataPhoto(image)
    const mask = waterMask(icons)
    const ocean = bitmap()
    const ox = ocean.getContext('2d')
    const iconLayers = icons.map(m => {
      const c = bitmap()
      const x = c.getContext('2d')
      x.drawImage(withIcons, 0, 0)
      x.globalCompositeOperation = 'destination-in'
      x.drawImage(m, 0, 0)
      return c
    })
    let previousCount = -1
    draw = time => {
      const values = Array.from({ length: 5 }, (_, i) => smooth((time - 0.55 - i * 0.9) / 0.85))
      ctx.drawImage(image, 0, 0)
      ox.clearRect(0, 0, W, H)
      const phase = (time / 5) % 1
      ox.globalCompositeOperation = 'lighter'
      for (const ph of [phase, (phase + 0.5) % 1]) {
        ox.globalAlpha = 0.5 - 0.5 * Math.cos(ph * Math.PI * 2)
        for (let y = 130; y < H; y += 6) {
          const depth = 0.15 + 0.85 * smooth((y - 130) / 650)
          const travel = (ph - 0.5) * 56 * depth
          const ripple = Math.sin(y * 0.078 + time * 2.2) * 1.8 * depth
          const dx = travel * 0.83 + ripple
          const dy = travel * 0.55
          ox.save()
          ox.beginPath()
          ox.rect(0, y, W, 6)
          ox.clip()
          ox.drawImage(image, -dx, -dy)
          ox.restore()
        }
      }
      ox.globalAlpha = 1
      ox.globalCompositeOperation = 'destination-in'
      ox.drawImage(mask, 0, 0)
      ox.globalCompositeOperation = 'source-over'
      ctx.drawImage(ocean, 0, 0)
      values.forEach((v, i) => {
        if (v) { ctx.globalAlpha = v; ctx.drawImage(iconLayers[i], 0, 0) }
      })
      ctx.globalAlpha = 1
      const count = values.filter(v => v === 1).length
      if (count !== previousCount) {
        canvas.dataset.iconsRevealed = String(count)
        previousCount = count
      }
    }
    draw(0)
    canvas.dataset.motionReady = 'true'
    initialized = true
    sync()
  }
  image.src = imageUrl

  return () => {
    disposed = true
    stop()
    observer?.disconnect()
    document.removeEventListener('visibilitychange', sync)
    image.onload = null
    image.removeAttribute('src')
    delete canvas.dataset.motionReady
    delete canvas.dataset.iconsRevealed
  }
}
