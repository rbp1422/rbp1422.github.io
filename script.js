const imgE1 = document.getElementById('random-image');
const imgE2 = document.getElementById('random-image2');
const videoE1 = document.getElementById('random-video-landscape1');
const videoE2 = document.getElementById('random-video-landscape2');
const videoE3 = document.getElementById('random-video-portrait');
const audio = document.getElementById('random-audio');

const btn = document.getElementById('btn');

const srcArray = ["photos/photo1.jpg", "photos/photo2.jpg", "photos/photo3.jpg", "photos/photo4.jpg", "photos/photo5.jpg"];

const scrArray2 = ["photos/vidlandscape1.mp4", "photos/vidlandscape2.mp4"];

const scrArray3 = ["photos/vidportrait1.mp4", "photos/vidportrait2.mp4"];

const scrArray4 = ["audio/audio1.mp3", "audio/audio2.mp3"];

btn.addEventListener('click', () => {


randomImage2();
randomImage1();
randomVideoLandscape2();
randomVideoLandscape1();
randomVideoPortrait();
randomAudio();
});


let index1;
let index2;
let index3;
let index4;
let index5;
let index6;

randomImage2();
randomImage1();
randomVideoLandscape2();
randomVideoLandscape1();
randomVideoPortrait();
randomAudio();




function randomImage1() {

const randomIndex1 = Math.floor(Math.random() * srcArray.length);

if (randomIndex1 !== index1 && randomIndex1 !== index2) {
    imgE1.src = srcArray[randomIndex1];

    index1 = randomIndex1;
}
else{
randomImage1();
}

}

function randomImage2() {

const randomIndex2 = Math.floor(Math.random() * srcArray.length);

if (randomIndex2 !== index2){
imgE2.src = srcArray[randomIndex2];

index2 = randomIndex2;

}else{
randomImage2();

}

}


function randomVideoLandscape1(){

const randomIndex3 = Math.floor(Math.random() * scrArray2.length);

if (randomIndex3 !== index3){
videoE1.src = scrArray2[randomIndex3];
index3 = randomIndex3;

}else{
randomVideoLandscape1();

}




}


function randomVideoLandscape2(){

const randomIndex4 = Math.floor(Math.random() * scrArray2.length);

if (randomIndex4 !== index4 ){
videoE2.src = scrArray2[randomIndex4];
index4 = randomIndex4;

}else{
randomVideoLandscape2();

}




}

function randomVideoPortrait(){

const randomIndex5 = Math.floor(Math.random() * scrArray3.length);

if (randomIndex5 !== index5 ){
videoE3.src = scrArray3[randomIndex5];
index5 = randomIndex5;

}else{
randomVideoPortrait();

}




}

function randomAudio(){

const randomIndex6 = Math.floor(Math.random() * scrArray4.length);

if (randomIndex6 !== index6 ){
audio.src = scrArray4[randomIndex6];
index6 = randomIndex6;

}else{
randomAudio();

}




}