export class Input{
 constructor(canvas){
  this.keys=new Set();this.pulseRequested=false;this.jumpRequested=false;this.touchAxis=0;this.touchJump=false;
  window.addEventListener('keydown',e=>{const k=e.key.toLowerCase();if(['arrowleft','arrowright','arrowup',' '].includes(k))e.preventDefault();if(!this.keys.has(k)&&['w','arrowup',' '].includes(k))this.jumpRequested=true;if(k==='e')this.pulseRequested=true;this.keys.add(k);});
  window.addEventListener('keyup',e=>this.keys.delete(e.key.toLowerCase()));
  canvas.addEventListener('pointerdown',()=>{this.pulseRequested=true;});
 }
 axis(){const keyboard=(this.keys.has('d')||this.keys.has('arrowright')?1:0)-(this.keys.has('a')||this.keys.has('arrowleft')?1:0);return keyboard||this.touchAxis;}
 consumeJump(){const v=this.jumpRequested||this.touchJump;this.jumpRequested=false;this.touchJump=false;return v;}
 consumePulse(){const v=this.pulseRequested;this.pulseRequested=false;return v;}
 setTouchAxis(value){this.touchAxis=value;}
 requestJump(){this.touchJump=true;}
 requestPulse(){this.pulseRequested=true;}
}