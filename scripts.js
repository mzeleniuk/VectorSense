function oxygenScannerApp() {
  return {
    activeCaption: "Preparing oxygen telemetry...",
    captionPool: [
      "Calibrating orbital oxygen triangulation...",
      "Consulting the plants for second opinions...",
      "Cross-checking with coffee machine exhaust model...",
      "Decoding HVAC passive-aggressive signals...",
      "Engaging invisible nano-sensors...",
      "Estimating breathable optimism index...",
      "Factoring in open-window probability matrix...",
      "Measuring ambient existential density...",
      "Parsing ventilation aura signatures...",
      "Validating against yesterday's baseline excuses...",
    ],
    stepsCount: 5,
    completedSteps: [],
    currentStep: 0,
    currentSteps: [],
    intervalId: null,
    isRunning: false,
    phase: "idle",
    progressPercent: 0,
    resultData: { co2: "--", confidence: "--", message: "", oxygen: "--" },
    startMeasurement() {
      if (this.isRunning) return;

      const shuffled = [...this.captionPool].sort(() => Math.random() - 0.5);
      this.currentSteps = shuffled.slice(0, this.stepsCount);

      this.activeCaption = this.currentSteps[0];
      this.clearTimer();
      this.completedSteps = [];
      this.currentStep = 0;
      this.isRunning = true;
      this.phase = "loading";
      this.progressPercent = 0;

      const runStep = () => {
        this.currentStep += 1;

        if (this.currentStep >= 1) {
          this.completedSteps.push(this.currentSteps[this.currentStep - 1]);
        }

        if (this.currentStep < this.currentSteps.length) {
          this.activeCaption = this.currentSteps[this.currentStep];
          this.progressPercent = Math.round(
            (this.currentStep / this.currentSteps.length) * 100,
          );

          const delay = 500 + Math.random() * 1500;
          this.intervalId = setTimeout(runStep, delay);
        } else {
          this.progressPercent = 100;
          this.clearTimer();

          const finishDelay = 500 + Math.random() * 1500;
          setTimeout(() => this.finishMeasurement(), finishDelay);
        }
      };

      const initialDelay = 500 + Math.random() * 1500;
      this.intervalId = setTimeout(runStep, initialDelay);
    },
    finishMeasurement() {
      this.clearTimer();

      const co2Value = Math.round(640 + Math.random() * 320);
      const confidenceValue = `${Math.round(93 + Math.random() * 6)}%`;
      const messages = [
        "Air quality certified. No refunds on exhaled CO₂.",
        "Air quality is officially suitable for dramatic brainstorming.",
        "Air quality: good. Outlook on inbox: not our department.",
        "Atmosphere nominal. Suggest opening a window and your mind.",
        "Atmosphere stable. Mild traces of deadline panic detected.",
        "Breathable. The oxygen-to-meeting ratio remains concerning.",
        "Breathing conditions optimal for pretending meetings are productive.",
        "CO₂ levels acceptable. Your ideas may still need ventilation.",
        "Oxygen is healthy. Motivation levels are outside our calibration.",
        "Oxygen sufficient for sustained focus. Use responsibly.",
      ];
      const oxygenValue = (20.4 + Math.random() * 0.8).toFixed(1);

      this.resultData = {
        co2: String(co2Value),
        confidence: confidenceValue,
        message: messages[Math.floor(Math.random() * messages.length)],
        oxygen: oxygenValue,
      };

      this.phase = "result";
      this.isRunning = false;
    },
    clearTimer() {
      if (this.intervalId) {
        clearTimeout(this.intervalId);
        this.intervalId = null;
      }
    },
  };
}
