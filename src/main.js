import {Input} from './input.js';
import {Renderer} from './renderer.js';
import {Game} from './game.js';
import {AudioFX} from './audio.js';
import {HUD} from './hud.js';

const canvas=document.querySelector('#game');
const ctx=canvas.getContext('2d');
const input=new Input(canvas);
const audio=new AudioFX();
const renderer=new Renderer(ctx);
const game=new Game(input,audio);
const hud=new HUD();

document.querySelector('#startButton').addEventListener('click',()=>game.start());
document.querySelector('#restartButton').addEventListener('click',()=>game.restart());

const bindHold=(id,down,up=()=>{})=>{
 const button=document.querySelector(id);
 button.addEventListener('pointerdown',event=>{event.preventDefault();button.setPointerCapture(event.pointerId);down();});
 const release=()=>up();
 button.addEventListener('pointerup',release);
 button.addEventListener('pointercancel',release);
 button.addEventListener('lostpointercapture',release);
};
bindHold('#leftButton',()=>input.setTouchAxis(-1),()=>input.setTouchAxis(0));
bindHold('#rightButton',()=>input.setTouchAxis(1),()=>input.setTouchAxis(0));
document.querySelector('#jumpButton').addEventListener('pointerdown',event=>{event.preventDefault();input.requestJump();});
document.querySelector('#pulseButton').addEventListener('pointerdown',event=>{event.preventDefault();input.requestPulse();});

const soundButton=document.querySelector('#soundButton');
soundButton.addEventListener('click',()=>{
 const on=audio.toggle();
 soundButton.textContent='Sound: '+(on?'on':'off');
 soundButton.setAttribute('aria-pressed',String(on));
});

function frame(){game.update();renderer.draw(game);hud.update(game);requestAnimationFrame(frame);}
frame();