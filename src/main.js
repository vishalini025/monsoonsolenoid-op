import {Input} from './input.js';import {Renderer} from './renderer.js';import {Game} from './game.js';import {AudioFX} from './audio.js';import {HUD} from './hud.js';
const canvas=document.querySelector('#game'),ctx=canvas.getContext('2d');const input=new Input(canvas),audio=new AudioFX(),renderer=new Renderer(ctx),game=new Game(input,audio),hud=new HUD();
document.querySelector('#startButton').addEventListener('click',()=>game.start());
document.querySelector('#restartButton').addEventListener('click',()=>game.restart());
const soundButton=document.querySelector('#soundButton');soundButton.addEventListener('click',()=>{const on=audio.toggle();soundButton.textContent='Sound: '+(on?'on':'off');soundButton.setAttribute('aria-pressed',String(on));});
function frame(){game.update();renderer.draw(game);hud.update(game);requestAnimationFrame(frame);}frame();