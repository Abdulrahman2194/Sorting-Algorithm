export class Animator {
  constructor({ speed = 120, onFrame, onComplete, onStatus }) {
    this.speed = speed;
    this.onFrame = onFrame;
    this.onComplete = onComplete;
    this.onStatus = onStatus;
    this.steps = [];
    this.running = false;
    this.paused = false;
    this.currentIndex = 0;
    this.timerId = null;
    this.startedAt = 0;
  }

  setSpeed(speed) {
    this.speed = speed;
  }

  setSteps(steps) {
    this.steps = steps;
    this.currentIndex = 0;
  }

  start() {
    if (this.running || this.steps.length === 0) {
      return;
    }

    this.running = true;
    this.paused = false;
    this.startedAt = performance.now();
    this.onStatus('Running');
    this.scheduleNext();
  }

  pause() {
    if (!this.running || this.paused) {
      return;
    }

    this.paused = true;
    this.running = false;
    clearTimeout(this.timerId);
    this.onStatus('Paused');
  }

  resume() {
    if (!this.paused || this.steps.length === 0) {
      return;
    }

    this.running = true;
    this.paused = false;
    this.onStatus('Running');
    this.scheduleNext();
  }

  reset() {
    clearTimeout(this.timerId);
    this.running = false;
    this.paused = false;
    this.currentIndex = 0;
    this.onStatus('Ready');
    this.onFrame(null, true);
  }

  scheduleNext() {
    if (!this.running) {
      return;
    }

    if (this.currentIndex >= this.steps.length) {
      this.finish();
      return;
    }

    const step = this.steps[this.currentIndex];
    this.timerId = setTimeout(() => {
      this.onFrame(step, false);
      this.currentIndex += 1;

      if (this.currentIndex >= this.steps.length) {
        this.finish();
        return;
      }

      this.scheduleNext();
    }, this.speed);
  }

  finish() {
    clearTimeout(this.timerId);
    this.running = false;
    this.paused = false;
    this.onStatus('Complete');
    this.onComplete(performance.now() - this.startedAt);
  }
}
