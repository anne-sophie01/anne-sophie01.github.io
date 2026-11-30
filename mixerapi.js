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

// --- Feature: Volume up / Volume down ---

function volumeUp(file) {
  var audio = getAudio(file);
  audio.volume = Math.min(1, audio.volume + 0.1);
}

function volumeDown(file) {
  var audio = getAudio(file);
  audio.volume = Math.max(0, audio.volume - 0.1);
}

// --- Feature: Play / Mute all sounds ---

//The parameter files is an array with the names of the sound files
function playAll(files) {
  for (var i = 0; i < files.length; i++) {
    play(files[i]);
  }
}

function muteAll(files) {
  allMuted = !allMuted;
  for (var i = 0; i < files.length; i++) {
    var audio = getAudio(files[i]);
    audio.muted = allMuted;
  }
}