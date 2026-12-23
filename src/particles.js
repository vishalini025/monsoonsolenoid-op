export class Particles{
 constructor(){this.items=[];}
 burst(x,y,count=12){for(let i=0;i<count;i++){const a=Math.random()*Math.PI*2,s=1+Math.random()*3;this.items.push({x,y,vx:Math.cos(a)*s,vy:Math.sin(a)*s-1,life:24+Math.random()*12});}}
 update(){this.items=this.items.filter(p=>p.life>0);for(const p of this.items){p.x+=p.vx;p.y+=p.vy;p.vy+=.12;p.life--;}}
 draw(ctx){ctx.fillStyle='#d7f4c5';for(const p of this.items){ctx.globalAlpha=p.life/36;ctx.fillRect(p.x,p.y,4,4);}ctx.globalAlpha=1;}
}