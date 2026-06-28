// ========== CYBER THREAT MAP v2 ==========
const canvas = document.getElementById('globeCanvas');
const ctx = canvas.getContext('2d');

let W, H, cx, cy, R;
let rotX = -0.3, rotY = 0;
let autoRotY = 0.003;
let dragging = false;
let lastMX = 0, lastMY = 0;
let zoom = 1;
let viewMode = 'globe'; // 'globe' or 'map'

// Attack countries with their centers
const attackCountries = [
    { n:'مصر', f:'🇪🇬', lat:26.8, lng:30.8, a:0 },
    { n:'USA', f:'🇺🇸', lat:37, lng:-95.7, a:0 },
    { n:'الصين', f:'🇨🇳', lat:35.8, lng:104.2, a:0 },
    { n:'روسيا', f:'🇷🇺', lat:61.5, lng:105.3, a:0 },
    { n:'الهند', f:'🇮🇳', lat:20.6, lng:78.9, a:0 },
    { n:'البرازيل', f:'🇧🇷', lat:-14.2, lng:-51.9, a:0 },
    { n:'بريطانيا', f:'🇬🇧', lat:55.4, lng:-3.4, a:0 },
    { n:'ألمانيا', f:'🇩🇪', lat:51.2, lng:10.4, a:0 },
    { n:'فرنسا', f:'🇫🇷', lat:46.2, lng:2.2, a:0 },
    { n:'اليابان', f:'🇯🇵', lat:36.2, lng:138.3, a:0 },
    { n:'كوريا', f:'🇰🇷', lat:35.9, lng:127.8, a:0 },
    { n:'أستراليا', f:'🇦🇺', lat:-25.3, lng:133.8, a:0 },
    { n:'كندا', f:'🇨🇦', lat:56.1, lng:-106.3, a:0 },
    { n:'تركيا', f:'🇹🇷', lat:38.9, lng:35.2, a:0 },
    { n:'السعودية', f:'🇸🇦', lat:23.9, lng:45.1, a:0 },
    { n:'إيران', f:'🇮🇷', lat:32.4, lng:53.7, a:0 },
    { n:'إندونيسيا', f:'🇮🇩', lat:-0.8, lng:113.9, a:0 },
    { n:'نيجيريا', f:'🇳🇬', lat:9.1, lng:8.7, a:0 },
    { n:'جنوب أفريقيا', f:'🇿🇦', lat:-30.6, lng:22.9, a:0 },
    { n:'المكسيك', f:'🇲🇽', lat:23.6, lng:-102.6, a:0 },
    { n:'إيطاليا', f:'🇮🇹', lat:41.9, lng:12.6, a:0 },
    { n:'إسبانيا', f:'🇪🇸', lat:40.5, lng:-3.7, a:0 },
    { n:'بولندا', f:'🇵🇱', lat:51.9, lng:19.1, a:0 },
    { n:'تايلاند', f:'🇹🇭', lat:15.9, lng:100.9, a:0 },
    { n:'باكستان', f:'🇵🇰', lat:30.4, lng:69.3, a:0 }
];

const atkTypes = [
    { c:'OAS', color:'#00ff88' },
    { c:'ODS', color:'#ff4444' },
    { c:'MAV', color:'#ff8800' },
    { c:'WAV', color:'#00ccff' },
    { c:'IDS', color:'#ff00ff' },
    { c:'VUL', color:'#ffff00' },
    { c:'KAS', color:'#ff6699' },
    { c:'RMW', color:'#88ff00' },
    { c:'DDoS', color:'#ff0066' }
];

let stats = {};
let attackLines = [];

function resize() {
    const c = canvas.parentElement;
    W = c.clientWidth; H = c.clientHeight;
    canvas.width = W; canvas.height = H;
    cx = W/2; cy = H/2;
    R = Math.min(W,H)*0.38 * zoom;
}

function ll2xyz(lat,lng) {
    const p = (90-lat)*Math.PI/180, t = (lng+180)*Math.PI/180;
    return { x:-(R*Math.sin(p)*Math.cos(t)), z:R*Math.sin(p)*Math.sin(t), y:R*Math.cos(p) };
}

function rot(x,y,z) {
    const c1=Math.cos(rotY), s1=Math.sin(rotY);
    let x1=x*c1-z*s1, z1=x*s1+z*c1;
    const c2=Math.cos(rotX), s2=Math.sin(rotX);
    let y1=y*c2-z1*s2, z2=y*s2+z1*c2;
    return {x:x1, y:y1, z:z2};
}

function proj(x,y,z) {
    const p=1000, s=p/(p+z);
    return { x:cx+x*s, y:cy+y*s, s };
}

// Draw ocean sphere
function drawOcean() {
    const og = ctx.createRadialGradient(cx,cy,R*0.7,cx,cy,R*1.6);
    og.addColorStop(0,'rgba(0,60,100,0.12)');
    og.addColorStop(1,'transparent');
    ctx.fillStyle=og;
    ctx.beginPath(); ctx.arc(cx,cy,R*1.6,0,Math.PI*2); ctx.fill();

    const og2 = ctx.createRadialGradient(cx-R*0.3,cy-R*0.3,0,cx,cy,R);
    og2.addColorStop(0,'rgba(100,160,180,0.95)');
    og2.addColorStop(0.4,'rgba(60,120,150,0.9)');
    og2.addColorStop(0.8,'rgba(30,80,110,0.85)');
    og2.addColorStop(1,'rgba(15,50,80,0.8)');
    ctx.fillStyle=og2;
    ctx.beginPath(); ctx.arc(cx,cy,R,0,Math.PI*2); ctx.fill();

    ctx.strokeStyle='rgba(80,160,200,0.35)';
    ctx.lineWidth=2;
    ctx.beginPath(); ctx.arc(cx,cy,R,0,Math.PI*2); ctx.stroke();

    const hl = ctx.createRadialGradient(cx-R*0.25,cy-R*0.3,0,cx-R*0.25,cy-R*0.3,R*0.5);
    hl.addColorStop(0,'rgba(180,220,255,0.2)');
    hl.addColorStop(1,'transparent');
    ctx.fillStyle=hl;
    ctx.beginPath(); ctx.arc(cx,cy,R,0,Math.PI*2); ctx.fill();
}

// Draw grid
function drawGrid() {
    ctx.strokeStyle='rgba(60,120,150,0.12)';
    ctx.lineWidth=0.4;
    for (let lat=-75;lat<=75;lat+=15) {
        ctx.beginPath(); let s=false;
        for (let lng=-180;lng<=180;lng+=4) {
            const p=ll2xyz(lat,lng), r=rot(p.x,p.y,p.z);
            if (r.z<R*0.05) {
                const pr=proj(r.x,r.y,r.z);
                if(!s){ctx.moveTo(pr.x,pr.y);s=true;}else ctx.lineTo(pr.x,pr.y);
            }
        }
        ctx.stroke();
    }
    for (let lng=-180;lng<180;lng+=15) {
        ctx.beginPath(); let s=false;
        for (let lat=-90;lat<=90;lat+=4) {
            const p=ll2xyz(lat,lng), r=rot(p.x,p.y,p.z);
            if (r.z<R*0.05) {
                const pr=proj(r.x,r.y,r.z);
                if(!s){ctx.moveTo(pr.x,pr.y);s=true;}else ctx.lineTo(pr.x,pr.y);
            }
        }
        ctx.stroke();
    }
}

// Draw country borders from COUNTRIES data
function drawCountryBorders() {
    if (typeof COUNTRIES === 'undefined') return;
    
    COUNTRIES.forEach(country => {
        if (!country.polys) return;
        
        country.polys.forEach(poly => {
            let pts=[];
            poly.forEach(p=>{
                const lp=ll2xyz(p[1],p[0]); // Note: COUNTRIES data is [lng, lat]
                const rp=rot(lp.x,lp.y,lp.z);
                if(rp.z<R*0.05){pts.push(proj(rp.x,rp.y,rp.z));}
            });
            if(pts.length>2){
                ctx.beginPath();
                ctx.moveTo(pts[0].x,pts[0].y);
                for(let i=1;i<pts.length;i++) ctx.lineTo(pts[i].x,pts[i].y);
                ctx.closePath();
                // Fill country
                ctx.fillStyle='rgba(20,60,40,0.35)';
                ctx.fill();
                // Border
                ctx.strokeStyle='rgba(0,180,255,0.5)';
                ctx.lineWidth=0.8;
                ctx.stroke();
            }
        });
        
        // Draw country name for larger countries
        if (country.polys && country.polys[0] && country.polys[0].length > 5) {
            const poly = country.polys[0];
            const midIdx = Math.floor(poly.length / 2);
            const mid = poly[midIdx];
            const lp = ll2xyz(mid[1], mid[0]);
            const rp = rot(lp.x, lp.y, lp.z);
            if (rp.z < R * 0.05) {
                const pr = proj(rp.x, rp.y, rp.z);
                if (pr.s > 0.3) {
                    ctx.fillStyle = `rgba(255,255,255,${Math.min(0.7, pr.s * 0.8)})`;
                    ctx.font = `bold ${Math.max(6, 7 * pr.s)}px Arial`;
                    ctx.textAlign = 'center';
                    ctx.fillText(country.ar, pr.x, pr.y);
                }
            }
        }
    });
}

// Draw attack countries with dots
function drawAttackCountries() {
    attackCountries.forEach(c=>{
        const p=ll2xyz(c.lat,c.lng), r=rot(p.x,p.y,p.z);
        if(r.z<R*0.05){
            const pr=proj(r.x,r.y,r.z);
            drawDot(pr.x,pr.y,pr.s,c);
        }
    });
}

function drawDot(x,y,s,c) {
    const i=Math.min(c.a/60,1);
    if(c.a>10){
        const g=ctx.createRadialGradient(x,y,0,x,y,(8+i*12)*s);
        g.addColorStop(0,`rgba(255,60,60,${0.6*i})`);
        g.addColorStop(1,'transparent');
        ctx.fillStyle=g;ctx.beginPath();ctx.arc(x,y,(8+i*12)*s,0,Math.PI*2);ctx.fill();
    }
    ctx.fillStyle=c.a>50?'#ff3333':c.a>20?'#ff6600':c.a>5?'#00ccff':'rgba(0,180,255,0.5)';
    ctx.beginPath();ctx.arc(x,y,(c.a>5?3:1.5)*s,0,Math.PI*2);ctx.fill();
    if(s>0.5&&c.a>5){
        ctx.fillStyle=`rgba(255,255,255,${Math.min(0.85,s)})`;
        ctx.font=`bold ${Math.max(8,9*s)}px monospace`;
        ctx.textAlign='center';ctx.fillText(c.n,x,y-8*s);
    }
}

// Draw attack lines
function drawAttacks() {
    attackLines.forEach((l,i)=>{
        let fp,tp;
        const fPt=ll2xyz(l.f.lat,l.f.lng),tPt=ll2xyz(l.t.lat,l.t.lng);
        const fr=rot(fPt.x,fPt.y,fPt.z),tr=rot(tPt.x,tPt.y,tPt.z);
        if(fr.z>R*0.15||tr.z>R*0.15){l.p+=0.03;l.o-=0.008;if(l.p>=1||l.o<=0)attackLines.splice(i,1);return;}
        fp=proj(fr.x,fr.y,fr.z);tp=proj(tr.x,tr.y,tr.z);
        
        const mx=(fp.x+tp.x)/2, my=(fp.y+tp.y)/2-50;
        ctx.globalAlpha=Math.max(0,l.o);
        ctx.strokeStyle=l.color;ctx.lineWidth=1.5;
        ctx.beginPath();ctx.moveTo(fp.x,fp.y);ctx.quadraticCurveTo(mx,my,tp.x,tp.y);ctx.stroke();
        const prog=l.p;
        const px=(1-prog)*(1-prog)*fp.x+2*(1-prog)*prog*mx+prog*prog*tp.x;
        const py=(1-prog)*(1-prog)*fp.y+2*(1-prog)*prog*my+prog*prog*tp.y;
        ctx.fillStyle=l.color;ctx.beginPath();ctx.arc(px,py,2.5,0,Math.PI*2);ctx.fill();
        if(prog>0.9){
            const fl=ctx.createRadialGradient(tp.x,tp.y,0,tp.x,tp.y,8);
            fl.addColorStop(0,l.color);fl.addColorStop(1,'transparent');
            ctx.fillStyle=fl;ctx.beginPath();ctx.arc(tp.x,tp.y,8,0,Math.PI*2);ctx.fill();
        }
        ctx.globalAlpha=1;
        l.p+=0.025;l.o-=0.006;
        if(l.p>=1||l.o<=0)attackLines.splice(i,1);
    });
}

function render() {
    ctx.clearRect(0,0,W,H);
    if (viewMode === 'globe') {
        drawOcean();
        drawGrid();
        drawCountryBorders();
        drawAttackCountries();
        drawAttacks();
    } else {
        drawFlatMap();
    }
}

function animate() {
    if(!dragging) rotY+=autoRotY;
    render();
    requestAnimationFrame(animate);
}

function createAttack() {
    const f=attackCountries[Math.floor(Math.random()*attackCountries.length)];
    let t=attackCountries[Math.floor(Math.random()*attackCountries.length)];
    while(t===f)t=attackCountries[Math.floor(Math.random()*attackCountries.length)];
    const type=atkTypes[Math.floor(Math.random()*atkTypes.length)];
    attackLines.push({f,t,color:type.color,p:0,o:0.9});
    stats[type.c]++;t.a++;
    updateStats();
}

function updateStats() {
    const ids=['oas','ods','mav','wav','ids','vul','kas','rmw','ddos'];
    const codes=['OAS','ODS','MAV','WAV','IDS','VUL','KAS','RMW','DDoS'];
    ids.forEach((id,i)=>{
        const el=document.getElementById(id);
        const cap=id.charAt(0).toUpperCase()+id.slice(1);
        const el2=document.getElementById('total'+cap);
        if(el)el.textContent=stats[codes[i]].toLocaleString();
        if(el2)el2.textContent=stats[codes[i]].toLocaleString();
    });
    document.getElementById('totalAttacks').textContent=Object.values(stats).reduce((a,b)=>a+b,0).toLocaleString();
    updateList();
}

function updateList() {
    const s=[...attackCountries].sort((a,b)=>b.a-a.a).slice(0,10);
    document.getElementById('countryList').innerHTML=s.map(c=>`<div class="country-item"><span class="country-name"><span class="country-flag">${c.f}</span>${c.n}</span><span class="country-count">${c.a.toLocaleString()}</span></div>`).join('');
}

function initStats() {
    stats={OAS:200000+Math.random()*100000|0,ODS:150000+Math.random()*80000|0,MAV:20000+Math.random()*10000|0,WAV:120000+Math.random()*60000|0,IDS:100000+Math.random()*50000|0,VUL:3000+Math.random()*2000|0,KAS:25000+Math.random()*15000|0,RMW:60000+Math.random()*30000|0,DDoS:40000+Math.random()*20000|0};
    attackCountries.forEach(c=>c.a=Math.random()*120|0);
    updateStats();
}

// Zoom controls
window.zoomIn=function(){zoom=Math.min(zoom*1.2,3);R=Math.min(W,H)*0.38*zoom;};
window.zoomOut=function(){zoom=Math.max(zoom/1.2,0.5);R=Math.min(W,H)*0.38*zoom;};

// Mouse
canvas.addEventListener('mousedown',e=>{dragging=true;lastMX=e.clientX;lastMY=e.clientY;});
canvas.addEventListener('mousemove',e=>{
    if(dragging){
        const dx=e.clientX-lastMX, dy=e.clientY-lastMY;
        rotY+=dx*0.005;rotX+=dy*0.005;rotX=Math.max(-1.2,Math.min(0.2,rotX));
        lastMX=e.clientX;lastMY=e.clientY;
    }
});
canvas.addEventListener('mouseup',()=>{dragging=false;});
canvas.addEventListener('mouseleave',()=>{dragging=false;});
canvas.addEventListener('wheel',e=>{e.preventDefault();if(e.deltaY<0)window.zoomIn();else window.zoomOut();},{passive:false});

// Touch
canvas.addEventListener('touchstart',e=>{dragging=true;lastMX=e.touches[0].clientX;lastMY=e.touches[0].clientY;});
canvas.addEventListener('touchmove',e=>{
    if(dragging){
        const dx=e.touches[0].clientX-lastMX,dy=e.touches[0].clientY-lastMY;
        rotY+=dx*0.005;rotX+=dy*0.005;rotX=Math.max(-1.2,Math.min(0.2,rotX));
        lastMX=e.touches[0].clientX;lastMY=e.touches[0].clientY;
    }
});
canvas.addEventListener('touchend',()=>{dragging=false;});

window.addEventListener('resize',resize);
resize();initStats();animate();
setInterval(createAttack,600);
setInterval(createAttack,1000);
setInterval(createAttack,1600);

// ========== FLAT MAP (Mercator) ==========
function ll2flat(lat, lng) {
    const x = (lng + 180) / 360 * W;
    const latRad = lat * Math.PI / 180;
    const mercN = Math.log(Math.tan((Math.PI / 4) + (latRad / 2)));
    const y = (H / 2) - (W * mercN / (2 * Math.PI));
    return { x, y };
}

function drawFlatMap() {
    // Background
    ctx.fillStyle = '#060e20';
    ctx.fillRect(0, 0, W, H);

    // Grid lines
    ctx.strokeStyle = 'rgba(60,120,150,0.1)';
    ctx.lineWidth = 0.4;
    for (let lat = -75; lat <= 75; lat += 15) {
        ctx.beginPath();
        const p1 = ll2flat(lat, -180);
        const p2 = ll2flat(lat, 180);
        ctx.moveTo(p1.x, p1.y);
        ctx.lineTo(p2.x, p2.y);
        ctx.stroke();
    }
    for (let lng = -180; lng <= 180; lng += 15) {
        ctx.beginPath();
        const p1 = ll2flat(-80, lng);
        const p2 = ll2flat(80, lng);
        ctx.moveTo(p1.x, p1.y);
        ctx.lineTo(p2.x, p2.y);
        ctx.stroke();
    }

    // Draw country borders
    if (typeof COUNTRIES !== 'undefined') {
        COUNTRIES.forEach(country => {
            if (!country.polys) return;
            country.polys.forEach(poly => {
                let pts = [];
                poly.forEach(p => {
                    const pt = ll2flat(p[1], p[0]);
                    if (pt.x >= -20 && pt.x <= W + 20 && pt.y >= -20 && pt.y <= H + 20) {
                        pts.push(pt);
                    }
                });
                if (pts.length > 2) {
                    ctx.beginPath();
                    ctx.moveTo(pts[0].x, pts[0].y);
                    for (let i = 1; i < pts.length; i++) ctx.lineTo(pts[i].x, pts[i].y);
                    ctx.closePath();
                    ctx.fillStyle = 'rgba(20,60,40,0.4)';
                    ctx.fill();
                    ctx.strokeStyle = 'rgba(0,180,255,0.5)';
                    ctx.lineWidth = 0.8;
                    ctx.stroke();
                }
            });
            // Country name
            if (country.polys && country.polys[0] && country.polys[0].length > 5) {
                const mid = country.polys[0][Math.floor(country.polys[0].length / 2)];
                const pt = ll2flat(mid[1], mid[0]);
                if (pt.x > 0 && pt.x < W && pt.y > 0 && pt.y < H) {
                    ctx.fillStyle = 'rgba(255,255,255,0.5)';
                    ctx.font = 'bold 8px Arial';
                    ctx.textAlign = 'center';
                    ctx.fillText(country.ar, pt.x, pt.y);
                }
            }
        });
    }

    // Draw attack countries as dots
    attackCountries.forEach(c => {
        const pt = ll2flat(c.lat, c.lng);
        if (pt.x < -50 || pt.x > W + 50 || pt.y < -50 || pt.y > H + 50) return;
        const i = Math.min(c.a / 60, 1);
        if (c.a > 10) {
            const g = ctx.createRadialGradient(pt.x, pt.y, 0, pt.x, pt.y, 10 + i * 12);
            g.addColorStop(0, `rgba(255,60,60,${0.5 * i})`);
            g.addColorStop(1, 'transparent');
            ctx.fillStyle = g;
            ctx.beginPath();
            ctx.arc(pt.x, pt.y, 10 + i * 12, 0, Math.PI * 2);
            ctx.fill();
        }
        ctx.fillStyle = c.a > 50 ? '#ff3333' : c.a > 20 ? '#ff6600' : c.a > 5 ? '#00ccff' : 'rgba(0,180,255,0.5)';
        ctx.beginPath();
        ctx.arc(pt.x, pt.y, c.a > 5 ? 3 : 1.5, 0, Math.PI * 2);
        ctx.fill();
        if (c.a > 5) {
            ctx.fillStyle = 'rgba(255,255,255,0.85)';
            ctx.font = 'bold 9px monospace';
            ctx.textAlign = 'center';
            ctx.fillText(c.n, pt.x, pt.y - 8);
        }
    });

    // Draw attack lines on flat map
    attackLines.forEach((l, i) => {
        const fp = ll2flat(l.f.lat, l.f.lng);
        const tp = ll2flat(l.t.lat, l.t.lng);
        const mx = (fp.x + tp.x) / 2;
        const my = Math.min(fp.y, tp.y) - 40;
        ctx.globalAlpha = Math.max(0, l.o);
        ctx.strokeStyle = l.color;
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.moveTo(fp.x, fp.y);
        ctx.quadraticCurveTo(mx, my, tp.x, tp.y);
        ctx.stroke();
        const prog = l.p;
        const px = (1 - prog) * (1 - prog) * fp.x + 2 * (1 - prog) * prog * mx + prog * prog * tp.x;
        const py = (1 - prog) * (1 - prog) * fp.y + 2 * (1 - prog) * prog * my + prog * prog * tp.y;
        ctx.fillStyle = l.color;
        ctx.beginPath();
        ctx.arc(px, py, 2.5, 0, Math.PI * 2);
        ctx.fill();
        if (prog > 0.9) {
            const fl = ctx.createRadialGradient(tp.x, tp.y, 0, tp.x, tp.y, 8);
            fl.addColorStop(0, l.color);
            fl.addColorStop(1, 'transparent');
            ctx.fillStyle = fl;
            ctx.beginPath();
            ctx.arc(tp.x, tp.y, 8, 0, Math.PI * 2);
            ctx.fill();
        }
        ctx.globalAlpha = 1;
        l.p += 0.025;
        l.o -= 0.006;
        if (l.p >= 1 || l.o <= 0) attackLines.splice(i, 1);
    });
}

// ========== VIEW TOGGLE ==========
function toggleView() {
    const btn = document.getElementById('viewToggle');
    if (viewMode === 'globe') {
        viewMode = 'map';
        btn.textContent = '🌐 كوكب';
        autoRotY = 0;
    } else {
        viewMode = 'globe';
        btn.textContent = '🗺️ خريطة';
        autoRotY = 0.003;
    }
}
window.toggleView = toggleView;
