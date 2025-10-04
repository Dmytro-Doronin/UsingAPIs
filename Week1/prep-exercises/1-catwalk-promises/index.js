'use strict';

const STEP_SIZE_PX = 10;
const STEP_INTERVAL_MS = 50;
const DANCE_TIME_MS = 5000;
const DANCING_CAT_URL = 'https://media1.tenor.com/images/2de63e950fb254920054f9bd081e8157/tenor.gif'
const WAlKING_CAT_URL =
  'http://www.anniemation.com/clip_art/images/cat-walk.gif';


function step(pos, img, stopPos, resolve) {
    pos += STEP_SIZE_PX
    img.style.left = `${pos}px`

    if (pos < stopPos) {
        setTimeout(() => step(pos, img, stopPos, resolve), STEP_INTERVAL_MS)
    } else {
        resolve()
    }

}

function walk(img, startPos, stopPos) {
  return new Promise((resolve) => {
      let pos = startPos
      img.style.left = `${pos}px`
      img.src = WAlKING_CAT_URL
      step(pos, img, stopPos, resolve)
  });
}

function dance(img) {
  return new Promise((resolve) => {
      img.src = DANCING_CAT_URL
      setTimeout(() =>{
          img.src = WAlKING_CAT_URL
          resolve()
      }, DANCE_TIME_MS)
  });
}

async function catWalk() {
  const img = document.querySelector('img');
  const startPos = -img.width;
  const centerPos = (window.innerWidth - img.width) / 2;
  const stopPos = window.innerWidth - img.width;

  catDanceLoop(img, startPos, centerPos, stopPos)
}

async function catDanceLoop(img, startPos, centerPos, stopPos) {
  await walk(img, startPos, centerPos)
  await dance(img)
  await walk(img, centerPos, stopPos)
  await catDanceLoop(img, startPos, centerPos, stopPos)
}

window.addEventListener('load', catWalk);