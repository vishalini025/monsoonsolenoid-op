export class Sluice{
 constructor(data){Object.assign(this,data);this.progress=0;this.open=false;this.cooldown=0;this.pulseFlash=0;}
 pulse(){if(this.open||this.cooldown>0)return false;this.progress++;this.pulseFlash=10;this.cooldown=12;if(this.progress>=this.required){this.open=true;return true;}return false;}
 update(){if(this.cooldown>0)this.cooldown--;if(this.pulseFlash>0)this.pulseFlash--;}
 get center(){return{x:this.x+this.w/2,y:this.y+this.h/2};}
}