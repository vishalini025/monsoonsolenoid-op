import {PHYSICS,WIDTH} from './config.js';
export class Player{
 constructor(x,y){this.x=x;this.y=y;this.w=28;this.h=42;this.vx=0;this.vy=0;this.grounded=false;this.facing=1;this.checkpoint={x,y};}
 update(input,platforms){const axis=input.axis();this.vx=this.vx*PHYSICS.friction+axis*PHYSICS.speed*(1-PHYSICS.friction);if(Math.abs(this.vx)<.08)this.vx=0;if(axis)this.facing=axis;
  if(input.consumeJump()&&this.grounded){this.vy=PHYSICS.jump;this.grounded=false;}
  this.vy=Math.min(14,this.vy+PHYSICS.gravity);this.x=Math.max(8,Math.min(WIDTH-this.w-8,this.x+this.vx));this.y+=this.vy;this.grounded=false;
  for(const p of platforms){if(this.x+this.w>p.x&&this.x<p.x+p.w&&this.vy>=0&&this.y+this.h>=p.y&&this.y+this.h<=p.y+this.vy+9){this.y=p.y-this.h;this.vy=0;this.grounded=true;}}
 }
 reset(){this.x=this.checkpoint.x;this.y=this.checkpoint.y;this.vx=this.vy=0;}
}