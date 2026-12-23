export class AudioFX{
 constructor(){this.enabled=true;this.ctx=null;}
 tone(freq=440,duration=.08){if(!this.enabled)return;try{this.ctx??=new(window.AudioContext||window.webkitAudioContext)();const o=this.ctx.createOscillator(),g=this.ctx.createGain();o.frequency.value=freq;g.gain.setValueAtTime(.06,this.ctx.currentTime);g.gain.exponentialRampToValueAtTime(.001,this.ctx.currentTime+duration);o.connect(g);g.connect(this.ctx.destination);o.start();o.stop(this.ctx.currentTime+duration);}catch{}}
 pulse(){this.tone(520,.09)} unlock(){this.tone(760,.18)} fail(){this.tone(150,.25)} toggle(){this.enabled=!this.enabled;return this.enabled;}
}