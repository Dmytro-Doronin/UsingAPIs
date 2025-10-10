'use strict';

const STEP_INTERVAL_MS = 50;
const STEP_SIZE_PX = 10;
const DANCE_TIME_MS = 5000;
const DANCING_CAT_URL = 'https://media1.tenor.com/images/2de63e950fb254920054f9bd081e8157/tenor.gif'
const WAlKING_CAT_URL =
    'http://www.anniemation.com/clip_art/images/cat-walk.gif';

async function step(pos, img, stopPos) {
    while (pos < stopPos) {
        pos += STEP_SIZE_PX;
        img.style.left = `${pos}px`;

        await new Promise(resolve => setTimeout(resolve, STEP_INTERVAL_MS));
    }
}


async function walk(img, startPos, stopPos) {
    let pos = startPos;
    img.style.left = `${pos}px`;
    img.src = WAlKING_CAT_URL;

    await step(pos, img, stopPos);

    return 'Cat finished walking';
}

async function dance(img) {
    img.src = DANCING_CAT_URL
    await new Promise(resolve => setTimeout(resolve, DANCE_TIME_MS));
    img.src = WAlKING_CAT_URL
}

async function catWalk() {
  const img = document.querySelector('img');
  const startPos = -img.width;
  const centerPos = (window.innerWidth - img.width) / 2;
  const stopPos = window.innerWidth;

  await catDanceLoop(img, startPos, centerPos, stopPos)
}

async function catDanceLoop(img, startPos, centerPos, stopPos) {
    await walk(img, startPos, centerPos)
    await dance(img)
    await walk(img, centerPos, stopPos)
    await catDanceLoop(img, startPos, centerPos, stopPos)
}

window.addEventListener('load', catWalk);