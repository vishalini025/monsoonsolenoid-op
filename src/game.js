import {LEVELS} from './level-data.js';
import {Player} from './player.js';
import {Sluice} from './sluice.js';
import {Particles} from './particles.js';
import {rectsOverlap,clamp} from './utils.js';
import {MAX_RUNOFF} from './config.js';

export class Game{
 constructor(input,audio){this.input=input;this.audio=audio;this.particles=new Particles();this.stage=0;this.loadLevel();}
 loadLevel(){this.level=LEVELS[this.stage];this.player=new Player(this.level.start.x,this.level.start.y);this.sluices=this.level.sluices.map(s=>new Sluice(s));this.runoff=8;this.pulseCount=0;this.state='ready';this.hint='Move close to a solenoid and pulse it to release its pin-lock.';this.tick=0;}
 start(){
  if(this.state==='won'){this.stage=this.stage===0?1:0;this.loadLevel();}
  if(this.state!=='playing'){this.state='playing';this.hint='Keep your rhythm and stay above the runoff.';}
 }
 restart(){this.loadLevel();this.state='playing';}
 update(){
  if(this.state!=='playing')return;
  this.tick++;this.runoff=clamp(this.runoff+this.level.runoffRate,0,MAX_RUNOFF);
  this.player.update(this.input,this.level.platforms);
  for(const cv of this.level.conveyors){if(this.player.x+this.player.w>cv.x&&this.player.x<cv.x+cv.w&&Math.abs(this.player.y+this.player.h-cv.y)<5)this.player.x=clamp(this.player.x+cv.dir*.8,0,930);}
  this.sluices.forEach(s=>s.update());
  if(this.input.consumePulse()){
   const target=this.sluices.filter(s=>!s.open).sort((a,b)=>Math.hypot(a.center.x-this.player.x,a.center.y-this.player.y)-Math.hypot(b.center.x-this.player.x,b.center.y-this.player.y))[0];
   if(target&&Math.hypot(target.center.x-this.player.x,target.center.y-this.player.y)<210){
    this.audio.pulse();
    if(target.pulse()){
     this.pulseCount++;this.particles.burst(target.center.x,target.center.y);this.audio.unlock();this.hint=target.label+' released!';
     if(this.stage===1&&this.pulseCount%3===0){this.level.conveyors.forEach(c=>c.dir*=-1);this.hint='Third successful lock! Conveyor directions reversed.';}
    }else this.hint='Pulse accepted — keep the rhythm!';
   }else this.hint='Move closer to a solenoid before pulsing.';
  }
  this.particles.update();
  if(this.runoff>=MAX_RUNOFF||this.player.y>540){this.state='lost';this.hint='The runoff overtook the terrace. Restart and try again.';this.audio.fail();}
  if(this.sluices.every(s=>s.open)&&rectsOverlap(this.player,{x:this.level.exit.x,y:this.level.exit.y,w:54,h:70})){this.state='won';this.hint=this.stage===0?'Level 1 cleared! Press Start for Level 2.':'Both stages complete — excellent work! Press Start to play again.';}
 }
}