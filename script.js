const imgE1 = document.getElementById('random-image');
const imgE2 = document.getElementById('random-image2');
const btn = document.getElementById('btn');

const srcArray = ["photos/photo1.jpg", "photos/photo2.jpg", "photos/photo3.jpg", "photos/photo4.jpg", "photos/photo5.jpg"];


btn.addEventListener('click', () => {
randomImage1();
randomImage2();
});


let index;

randomImage1();


function randomImage1() {

const randomIndex = Math.floor(Math.random() * srcArray.length);

if (randomIndex !== index){
imgE1.src = srcArray[randomIndex];

index = randomIndex;

}else{
randomImage1();

}

}

function randomImage2() {

const randomIndex = Math.floor(Math.random() * srcArray.length);

if (randomIndex !== index){
imgE2.src = srcArray[randomIndex];

index = randomIndex;

}else{
randomImage2();

}

}


