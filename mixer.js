// Sound Mixer API
// Features:
// Volume up/down, Play/Pause per sound, Play/Mute for all sounds.
// Functions take a sound file path; students map their own sounds to file
// paths in their own code.

var audioElements = {};
var allMuted = false;

function getAudio(file) {
  var audio = audioElements[file];
  if (!audio) {
    audio = new Audio(file);
    audio.loop = true;
    audio.volume = 0.5;
    audioElements[file] = audio;
  }
  return audio;
}

// --- Feature: Play / Pause for each sound ---

// The parameter file is the file path of the sound
function play(file) {
  var audio = getAudio(file);
  audio.play();
}

// The parameter file is the file path of the sound
function pause(file) {
  var audio = getAudio(file);
  audio.pause();
}






let cat = document.getElementById("catAlert")
cat.addEventListener("mouseover", showCat)

function showCat(event){
    alert ("Let's go pussycats!")
}

let sweetSound = "off";
let cartoonSound = "off";
let painSound = "off";
let hungrySound = "off";
let littleSound = "off";

let sweetKitty = document.getElementById("sweetKitty")
sweetKitty.addEventListener("click", meowSweetKitty)
function meowSweetKitty(event){
    if(sweetSound==="off"){
        play("/catsounds/sweetkitty.wav")
        sweetSound = "on";
    }
    else{
        pause("/catsounds/sweetkitty.wav")
        sweetSound = "off";
    }
}

let cartoonKitty = document.getElementById("cartoonKitty")
cartoonKitty.addEventListener("click", meowCartoonKitty)
function meowCartoonKitty(event){
    if(cartoonSound==="off"){
        play("/catsounds/cartoonkitty.wav")
        cartoonSound = "on";
    }
    else{
        pause("/catsounds/cartoonkitty.wav")
        cartoonSound = "off";
    }
}

let painKitty = document.getElementById("painKitty")
painKitty.addEventListener("click", meowPainKitty)
function meowPainKitty(event){
    if(painSound==="off"){
        play("/catsounds/painkitty.wav")
        painSound = "on";
    }
    else{
        pause("/catsounds/painkitty.wav")
        painSound = "off";
    }
}

let hungryKitty = document.getElementById("hungryKitty")
hungryKitty.addEventListener("click", meowHungryKitty)
function meowHungryKitty(event){
    if(hungrySound==="off"){
        play("/catsounds/hungrykitty.wav")
        hungrySound = "on";
    }
    else{
        pause("/catsounds/hungrykitty.wav")
        hungrySound = "off";
    }
}

let littleKitty = document.getElementById("littleKitty")
littleKitty.addEventListener("click", meowLittleKitty)
function meowLittleKitty(event){
    if(littleSound==="off"){
        play("/catsounds/littlekitty.wav")
        littleSound = "on";
    }
    else{
        pause("/catsounds/littlekitty.wav")
        littleSound = "off";
    }
}

let muteButton = document.getElementById("muteCats")

let files = [
    "/catsounds/sweetkitty.wav",
    "/catsounds/cartoonkitty.wav",
    "/catsounds/painkitty.wav",
    "/catsounds/hungrykitty.wav",
    "/catsounds/littlekitty.wav"
]

muteButton.addEventListener("click", function(){
    if(allMuted===false){
        for (var i = 0; i < files.length; i++) {
        var audio = getAudio(files[i]);
        audio.muted = true;
        }
        allMuted = true;
        muteCats.innerText="Play all cats"
    } else{
        for (var i = 0; i < files.length; i++) {
        var audio = getAudio(files[i]);
        audio.muted = false;
        play(files[i]);
        muteCats.innerText="Silence all cats"
        }
        allMuted = false;
        }
});


// --- Feature: Volume up / Volume down ---

// function volumeUp(file) {
//   var audio = getAudio(file);
//   audio.volume = Math.min(1, audio.volume + 0.1);
// }

// function volumeDown(file) {
//   var audio = getAudio(file);
//   audio.volume = Math.max(0, audio.volume - 0.1);
// }

let sweetUp = document.getElementById("sweetUp")
sweetUp.addEventListener("click", sweetVolumeUp)

function sweetVolumeUp(file) {
    var audio = getAudio("/catsounds/sweetkitty.wav");
    audio.volume = Math.min(1, audio.volume + 0.1);
}

let sweetDown = document.getElementById("sweetDown")
sweetDown.addEventListener("click", sweetVolumeDown)

function sweetVolumeDown(file) {
    var audio = getAudio("/catsounds/sweetkitty.wav");
    audio.volume = Math.max(0, audio.volume - 0.1);
}


let cartoonUp = document.getElementById("cartoonUp")
cartoonUp.addEventListener("click", cartoonVolumeUp)

function cartoonVolumeUp(file) {
    var audio = getAudio("/catsounds/cartoonkitty.wav");
    audio.volume = Math.min(1, audio.volume + 0.1);
}

let cartoonDown = document.getElementById("cartoonDown")
cartoonDown.addEventListener("click", cartoonVolumeDown)

function cartoonVolumeDown(file) {
    var audio = getAudio("/catsounds/cartoonkitty.wav");
    audio.volume = Math.max(0, audio.volume - 0.1);
}


let painUp = document.getElementById("painUp")
painUp.addEventListener("click", painVolumeUp)

function painVolumeUp(file) {
    var audio = getAudio("/catsounds/painkitty.wav");
    audio.volume = Math.min(1, audio.volume + 0.1);
}

let painDown = document.getElementById("painDown")
painDown.addEventListener("click", painVolumeDown)

function painVolumeDown(file) {
    var audio = getAudio("/catsounds/painkitty.wav");
    audio.volume = Math.max(0, audio.volume - 0.1);
}


let hungryUp = document.getElementById("hungryUp")
hungryUp.addEventListener("click", hungryVolumeUp)

function hungryVolumeUp(file) {
    var audio = getAudio("/catsounds/hungrykitty.wav");
    audio.volume = Math.min(1, audio.volume + 0.1);
}

let hungryDown = document.getElementById("hungryDown")
hungryDown.addEventListener("click", hungryVolumeDown)

function hungryVolumeDown(file) {
    var audio = getAudio("/catsounds/hungrykitty.wav");
    audio.volume = Math.max(0, audio.volume - 0.1);
}



let littleUp = document.getElementById("littleUp")
littleUp.addEventListener("click", littleVolumeUp)

function littleVolumeUp(file) {
    var audio = getAudio("/catsounds/littlekitty.wav");
    audio.volume = Math.min(1, audio.volume + 0.1);
}

let littleDown = document.getElementById("littleDown")
littleDown.addEventListener("click", littleVolumeDown)

function littleVolumeDown(file) {
    var audio = getAudio("/catsounds/littlekitty.wav");
    audio.volume = Math.max(0, audio.volume - 0.1);
}