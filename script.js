const imgE1 = document.getElementById('random-image');
const imgE2 = document.getElementById('random-image2');
const btn = document.getElementById('btn');

const srcArray = ["photos/photo1.jpg", "photos/photo2.jpg", "photos/photo3.jpg", "photos/photo4.jpg", "photos/photo5.jpg"];


btn.addEventListener('click', () => {


randomImage2();
randomImage1();

});


let index1;
let index2;

randomImage2();
randomImage1();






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


