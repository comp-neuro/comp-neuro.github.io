
(()=>{
const view=document.querySelector('.groupview'),dialog=document.querySelector('#photozoom'),full=dialog.querySelector('img');
view.onclick=()=>{const img=view.querySelector('img');full.src=img.src;full.alt=img.alt;dialog.showModal()};
dialog.onclick=e=>{if(e.target!==full)dialog.close()};
})();
