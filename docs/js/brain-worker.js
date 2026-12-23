// Draws the exact resting frame off the page's main thread, so coming to rest never stalls a drag.
importScripts('brain-data.js','brain-draw.js');
const canvas=new OffscreenCanvas(1200,930),draw=makeBrain(canvas.getContext('2d'),brainMesh);
onmessage=e=>{draw(e.data.view,false);const bitmap=canvas.transferToImageBitmap();postMessage({id:e.data.id,bitmap},[bitmap])};
