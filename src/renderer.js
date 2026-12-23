import {COLORS,WIDTH,HEIGHT} from './config.js';
export class Renderer{
 constructor(ctx){this.ctx=ctx;}
 draw(game){const c=this.ctx;c.clearRect(0,0,WIDTH,HEIGHT);const g=c.createLinearGradient(0,0,0,HEIGHT);g.addColorStop(0,'#a9d6d0');g.addColorStop(1,'#dce9c5');c.fillStyle=g;c.fillRect(0,0,WIDTH,HEIGHT);
  c.fillStyle='#d8eee0';for(let i=0;i<5;i++){c.beginPath();c.ellipse(100+i*210,180+i%2*35,170,65,0,0,Math.PI*2);c.fill();}
  for(const p of game.level.platforms){c.fillStyle=COLORS.soil;c.fillRect(p.x,p.y,p.w,p.h);c.fillStyle=COLORS.hill;c.fillRect(p.x,p.y,p.w,5);}
  for(const cv of game.level.conveyors){c.fillStyle=cv.dir>0?'#d8b66c':'#c98c68';c.fillRect(cv.x,cv.y,cv.w,cv.h);c.fillStyle='#493f31';for(let x=cv.x+10;x<cv.x+cv.w-5;x+=24){c.fillText(cv.dir>0?'›':'‹',x,cv.y+15);}}
  for(const s of game.sluices){c.fillStyle=s.open?'#a7df9c':(s.pulseFlash?'#fff1a8':'#426b70');c.fillRect(s.x,s.y,s.w,s.h);c.strokeStyle='#173334';c.strokeRect(s.x,s.y,s.w,s.h);c.fillStyle='#173334';c.font='12px system-ui';c.fillText(s.open?'OPEN':s.progress+'/'+s.required,s.x-3,s.y-8);}
  c.fillStyle=COLORS.water;c.fillRect(0,HEIGHT-game.runoff*2.2,WIDTH,game.runoff*2.2);c.fillStyle=COLORS.waterLight;c.fillRect(0,HEIGHT-game.runoff*2.2,WIDTH,5);
  c.fillStyle='#e8a84c';c.fillRect(game.level.exit.x,game.level.exit.y,24,70);c.fillStyle='#f8e6a4';c.fillRect(game.level.exit.x+24,game.level.exit.y+8,30,20);
  const p=game.player;c.fillStyle=COLORS.player;c.fillRect(p.x,p.y,p.w,p.h);c.fillStyle='#243c39';c.fillRect(p.x+(p.facing>0?18:5),p.y+10,5,5);
  game.particles.draw(c);
  if(game.state!=='playing'){c.fillStyle='#102526cc';c.fillRect(0,0,WIDTH,HEIGHT);c.textAlign='center';c.fillStyle='#f2f6e9';c.font='bold 36px system-ui';c.fillText(game.state==='won'?'Stage complete!':game.state==='lost'?'Runoff reached you':'Monsoon Solenoid',WIDTH/2,HEIGHT/2-8);c.font='18px system-ui';c.fillText(game.state==='won'?'Press Start for the next stage':'Press Start to begin',WIDTH/2,HEIGHT/2+28);c.textAlign='left';}
 }
}