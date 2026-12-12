// WonderDrobe Soft & Soothing Audio & Voiceover Engine (No Autoplay)
window.WonderDrobe = window.WonderDrobe || {};

(function () {
  const AVOID_VOICES = /(fred|albert|bad news|bahh|bells|boing|bubbles|cellos|deranged|good news|hysterical|jester|organ|superstar|trinoids|whisper|zarvox|eddy|flo|grandma|grandpa|junior|kathy|reed|rocko|sandy|shelley|ralph|bruce|espeak)/i;

  const FEMALE_PREF = [
    "ava", "samantha", "zoe", "aria", "jenny", "sonia", "libby",
    "karen", "moira", "serena", "tessa", "allison", "nicky",
    "victoria", "fiona", "kate", "google uk english female", "google us english"
  ];

  const MALE_PREF = [
    "oliver", "daniel", "arthur", "ryan", "guy", "andrew",
    "aaron", "evan", "nathan", "rishi", "alex", "tom",
    "google uk english male"
  ];

  class WonderAudioEngine {
    constructor() {
      this.soundEnabled = true;
      this.audioCtx = null;
      this.activeState = "idle"; // idle | speaking | paused
      this.activeButton = null;
      this.currentText = "";
      this.currentOptions = {};
      this.onStateChange = null;
      this.globalListeners = new Set();
      this.voices = [];
      this.fallbackTimer = null;
      this.speakStartTimer = null;
      this.utteranceSeq = 0;

      if ("speechSynthesis" in window) {
        this.refreshVoices();
        window.speechSynthesis.addEventListener("voiceschanged", () => this.refreshVoices());
      }
    }

    refreshVoices() {
      if ("speechSynthesis" in window) {
        this.voices = window.speechSynthesis.getVoices() || [];
      }
    }

    subscribe(fn) {
      this.globalListeners.add(fn);
      return () => this.globalListeners.delete(fn);
    }

    broadcast(state) {
      this.globalListeners.forEach(fn => fn(state));
    }

    scoreVoice(voice, gender) {
      const name = voice.name.toLowerCase();
      let score = 0;

      if (/^en[-_](us|gb|au|ca|ie|in)/i.test(voice.lang)) score += 15;
      else if (/^en/i.test(voice.lang)) score += 8;

      if (/(natural|neural|enhanced|premium)/i.test(name)) score += 35;
      if (/(google|microsoft)/i.test(name)) score += 12;

      const preferred = gender === "male" ? MALE_PREF : FEMALE_PREF;
      const opposite = gender === "male" ? FEMALE_PREF : MALE_PREF;

      const prefIdx = preferred.findIndex(kw => name.includes(kw));
      if (prefIdx !== -1) {
        score += 60 - Math.min(prefIdx, 20);
      }

      const oppIdx = opposite.findIndex(kw => name.includes(kw));
      if (oppIdx !== -1) {
        score -= 80;
      }

      if (gender === "male" && /\bmale\b/i.test(name)) score += 40;
      if (gender !== "male" && /\bfemale\b/i.test(name)) score += 40;

      return {
        score,
        matchedGender: prefIdx !== -1 || (gender === "male" ? /\bmale\b/i.test(name) : /\bfemale\b/i.test(name))
      };
    }

    pickVoice(gender = "soft") {
      this.refreshVoices();
      const enVoices = this.voices.filter(
        v => /^en/i.test(v.lang) && !AVOID_VOICES.test(v.name)
      );
      const pool = enVoices.length ? enVoices : this.voices.filter(v => !AVOID_VOICES.test(v.name));
      if (!pool.length) return { voice: this.voices[0] || null, matchedGender: false };

      let best = pool[0];
      let bestInfo = this.scoreVoice(best, gender);

      for (let i = 1; i < pool.length; i++) {
        const info = this.scoreVoice(pool[i], gender);
        if (info.score > bestInfo.score) {
          best = pool[i];
          bestInfo = info;
        }
      }

      return { voice: best, matchedGender: bestInfo.matchedGender };
    }

    ensureContext() {
      if (!this.soundEnabled) return null;
      if (!this.audioCtx && (window.AudioContext || window.webkitAudioContext)) {
        const Ctx = window.AudioContext || window.webkitAudioContext;
        this.audioCtx = new Ctx();
      }
      if (this.audioCtx && this.audioCtx.state === "suspended") {
        this.audioCtx.resume().catch(() => {});
      }
      return this.audioCtx;
    }

    playChime(kind = "sparkle") {
      if (!this.soundEnabled) return;
      const ctx = this.ensureContext();
      if (!ctx) return;

      const melodies = {
        wardrobe: [523.25, 659.25, 783.99, 987.77],
        page: [440, 523.25],
        sparkle: [587.33, 783.99],
        success: [523.25, 659.25, 783.99]
      };
      const notes = melodies[kind] || melodies.sparkle;
      const now = ctx.currentTime;

      notes.forEach((freq, idx) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = "sine";
        osc.frequency.setValueAtTime(freq, now + idx * 0.09);

        gain.gain.setValueAtTime(0.0001, now + idx * 0.09);
        gain.gain.linearRampToValueAtTime(0.032, now + idx * 0.09 + 0.03);
        gain.gain.exponentialRampToValueAtTime(0.0001, now + idx * 0.09 + 0.38);

        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(now + idx * 0.09);
        osc.stop(now + idx * 0.09 + 0.42);
      });
    }

    setGlobalSound(enabled) {
      this.soundEnabled = Boolean(enabled);
      if (!this.soundEnabled) {
        this.stop();
      }
    }

    clearActiveButton() {
      if (this.activeButton) {
        this.activeButton.classList.remove("is-speaking");
        this.activeButton.setAttribute("aria-pressed", "false");
      }
      this.activeButton = null;
    }

    notify(state) {
      this.activeState = state;
      if (typeof this.onStateChange === "function") {
        this.onStateChange(state);
      }
      this.broadcast(state);
    }

    stop() {
      this.utteranceSeq += 1;
      clearTimeout(this.fallbackTimer);
      clearTimeout(this.speakStartTimer);
      if ("speechSynthesis" in window) {
        window.speechSynthesis.cancel();
      }
      this.clearActiveButton();
      this.notify("idle");
    }

    pause() {
      if ("speechSynthesis" in window && window.speechSynthesis.speaking && !window.speechSynthesis.paused) {
        window.speechSynthesis.pause();
        if (this.activeButton) {
          this.activeButton.classList.remove("is-speaking");
        }
        this.notify("paused");
      } else if (this.activeState === "speaking") {
        clearTimeout(this.fallbackTimer);
        this.notify("paused");
      }
    }

    resume() {
      if (!this.soundEnabled) return;
      if ("speechSynthesis" in window && window.speechSynthesis.paused) {
        window.speechSynthesis.resume();
        if (this.activeButton) {
          this.activeButton.classList.add("is-speaking");
        }
        this.notify("speaking");
      } else if (this.currentText) {
        this.speak(this.currentText, this.activeButton, this.currentOptions);
      }
    }

    speak(text, buttonEl = null, options = {}) {
      const opts = typeof options === "function" ? { onStateChange: options } : options;
      const gender = opts.gender || "soft";
      const onStateChange = opts.onStateChange || null;

      this.stop();
      const seq = this.utteranceSeq;
      this.currentText = text;
      this.currentOptions = opts;
      this.onStateChange = onStateChange;

      if (buttonEl) {
        this.activeButton = buttonEl;
        this.activeButton.classList.add("is-speaking");
        this.activeButton.setAttribute("aria-pressed", "true");
      }

      if (!this.soundEnabled) {
        this.notify("speaking");
        this.fallbackTimer = setTimeout(() => {
          if (seq !== this.utteranceSeq) return;
          this.clearActiveButton();
          this.notify("idle");
        }, Math.max(2200, text.length * 52));
        return;
      }

      if ("speechSynthesis" in window) {
        const startSpeech = () => {
          if (seq !== this.utteranceSeq) return;
          const utter = new SpeechSynthesisUtterance(text);
          const { voice, matchedGender } = this.pickVoice(gender);
          if (voice) utter.voice = voice;

          if (gender === "male") {
            utter.rate = 0.9;
            utter.pitch = matchedGender ? 1.07 : 0.94;
          } else if (gender === "female") {
            utter.rate = 0.87;
            utter.pitch = matchedGender ? 1.12 : 1.15;
          } else {
            utter.rate = 0.85;
            utter.pitch = 1.05;
          }
          utter.volume = 0.92;

          utter.onstart = () => {
            if (seq === this.utteranceSeq) this.notify("speaking");
          };
          utter.onend = () => {
            if (seq !== this.utteranceSeq) return;
            this.clearActiveButton();
            this.notify("idle");
          };
          utter.onerror = () => {
            if (seq !== this.utteranceSeq) return;
            this.clearActiveButton();
            this.notify("idle");
          };

          this.notify("speaking");
          window.speechSynthesis.speak(utter);
        };

        this.playChime("sparkle");
        this.speakStartTimer = setTimeout(startSpeech, 80);
      } else {
        this.notify("speaking");
        this.fallbackTimer = setTimeout(() => {
          if (seq !== this.utteranceSeq) return;
          this.clearActiveButton();
          this.notify("idle");
        }, Math.max(2500, text.length * 55));
      }
    }
  }

  window.WonderDrobe.audioEngine = new WonderAudioEngine();
})();
