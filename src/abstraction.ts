// interface MediaPlayer {
//   play(): void;
//   pause(): void;
//   stop(): void;
// }

// class MusicPlayer implements MediaPlayer {
//   play() {
//     console.log("playing golf");
//   }

//   pause() {
//     console.log("Golf Paused");
//   }

//   stop() {
//     console.log("stop playing");
//   }
// }

// const tamim = new MusicPlayer();

// tamim.pause()

abstract class MediaPlayer {
  abstract play(): void;
  abstract pause(): void;
  abstract stop(): void;
}

class TamimPlayer extends MediaPlayer {
  play() {
    console.log("Playing music");
  }
  pause() {
    console.log("Pause Music");
  }
  stop() {
    console.log("Stop Music");
  }
  add() {
    console.log("Added Payment");
  }
}

const tamim = new TamimPlayer();
tamim.pause();
tamim.add();
