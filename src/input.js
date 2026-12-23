export class Input{
 constructor(canvas){this.keys=new Set();this.pointer=null;this.pulseRequested=false;this.jumpRequested=false;
  window.addEventListener('keydown',e=>{const k=e.key.toLowerCase();if(['arrowleft','arrowright','arrowup',' '].includes(k))e.preventDefault();if(!this.keys.has(k)&&['w','arrowup',' '].includes(k))this.jumpRequested=true;if(k==='e')this.pulseRequested=true;this.keys.add(k);});
  window.addEventListener('keyup',e=>this.keys.delete(e.key.toLowerCase()));
  canvas.addEventListener('pointerdown',e=>{const r=canvas.getBoundingClientRect();this.pointer={x:(e.clientX-r.left)*canvas.width/r.width,y:(e.clientY-r.top)*canvas.height/r.height};this.pulseRequested=true;});
 }
 axis(){return (this.keys.has('d')||this.keys.has('arrowright')?1:0)-(this.keys.has('a')||this.keys.has('arrowleft')?1:0);}
 consumeJump(){const v=this.jumpRequested;this.jumpRequested=false;return v;}
 consumePulse(){const v=this.pulseRequested;this.pulseRequested=false;return v;}
}