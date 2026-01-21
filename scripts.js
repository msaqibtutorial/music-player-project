var arr = [
    {

        Songname: "Jale 2",
        immge: "jale.jpg",
        url: "youtubemusic_songs_Jale 2.mp3",

    },

    {

        Songname: "pehle bhi main",
        immge: "animal.jpg",
        url: "youtubemusic_songs_Pehle Bhi Main.mp3",

    },


    {

        Songname: "Jale 2",
        immge: "ram.jpg",
        url: "youtubemusic_songs_Arjan Vailly Ne.mp3",

    },
];


var audio = new Audio();
var slected = 0;

function showData() {
    var clutter = "";
    arr.forEach(function (dts, indx) {

        clutter += `<div id=${indx} class="allsongs">
                <div  class="cartbox">
                    <img src="${dts.immge}" alt="">
                    <h4>${dts.Songname}</h4>
                </div>
                <p>wow</p> 
            </div>`;
    })
    document.querySelector(".line").innerHTML = clutter;
    audio.src = arr[slected].url;
    document.querySelector(".left").style.backgroundImage = `url(${arr[slected].immge})`;
}
showData()

function addistner() {

    document.querySelector(".line").addEventListener("click", function (e) {

        slected = e.target.id;
        showData();
        play.innerHTML = `<i class="ri-pause-mini-line"></i>`;
        flag = 1
        audio.play();
        console.log(slected);
    })
}
addistner();

var backward = document.querySelector("#backward");
var play = document.querySelector("#play");
var forward = document.querySelector("#forward");

var flag = 0;

play.addEventListener("click", function () {

    if (flag == 0) {
        play.innerHTML = `<i class="ri-pause-mini-line"></i>`;
        showData();
        audio.play();
        flag = 1;
    } else {
        play.innerHTML = `<i class="ri-play-line"></i>`;
        flag = 0;
        audio.pause();
    }
})

forward.addEventListener("click", function () {

    if (slected < arr.length - 1) {
        slected++;
        showData();
        audio.play();
        console.log("hey");
    } else {
        document.querySelector("#forward i").style.color = "gray"
        document.querySelector("#backward i").style.color = "white"

    }
})

backward.addEventListener("click", function () {

    if (slected > 0) {
        slected--;
        showData();
        audio.play();
        console.log("hey");
    } else {
        document.querySelector("#backward i").style.color = "gray"
        document.querySelector("#forward i").style.color = "white"

    }
})