export class HUD{
 constructor(){this.level=document.querySelector('#levelName');this.status=document.querySelector('#status');this.message=document.querySelector('#message');}
 update(game){this.level.textContent=game.level.name;this.status.textContent=game.state==='playing'?'Runoff '+Math.round(game.runoff)+'%':game.state.toUpperCase();this.message.textContent=game.hint;}
}