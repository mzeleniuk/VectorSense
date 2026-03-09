function getCo2LevelKey(ppm) {
  if (ppm < 720) return "co2LevelFresh";
  if (ppm < 800) return "co2LevelModerate";
  if (ppm < 880) return "co2LevelStuffy";
  return "co2LevelStale";
}

function getOxygenStatusKey(oxygenPercent) {
  if (oxygenPercent >= 21.0) return "oxygenStatusExcellent";
  if (oxygenPercent >= 20.7) return "oxygenStatusGreat";
  if (oxygenPercent >= 20.5) return "oxygenStatusGood";
  return "oxygenStatusFair";
}

function oxygenScannerApp() {
  return {
    activeCaption: "",
    completedSteps: [],
    currentStep: 0,
    currentSteps: [],
    intervalId: null,
    isRunning: false,
    phase: "idle",
    progressPercent: 0,
    resultData: { co2LevelKey: "", confidence: "--", message: "", oxygen: "--", statusKey: "" },
    stepsCount: 5,
    get captionPool() {
      const pool = Alpine.store("i18n")?.t("captionPool");
      return Array.isArray(pool) ? pool : [];
    },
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

      const co2Ppm = Math.round(700 + Math.random() * 360);
      const co2LevelKey = getCo2LevelKey(co2Ppm);
      const confidenceValue = `${Math.round(93 + Math.random() * 6)}%`;
      const messages = Alpine.store("i18n")?.t("resultMessages") || [];
      const messageList = Array.isArray(messages) ? messages : [];
      const oxygenRanges = {
        co2LevelFresh: [21.0, 21.2],
        co2LevelModerate: [20.6, 20.9],
        co2LevelStuffy: [20.5, 20.5],
        co2LevelStale: [20.4, 20.4],
      };
      const [minO2, maxO2] = oxygenRanges[co2LevelKey] || [20.4, 21.2];
      const oxygenValue = (minO2 + Math.random() * (maxO2 - minO2)).toFixed(1);
      const oxygenNum = parseFloat(oxygenValue);
      const statusKey = getOxygenStatusKey(oxygenNum);

      this.resultData = {
        co2LevelKey,
        confidence: confidenceValue,
        message: messageList[Math.floor(Math.random() * messageList.length)] || "",
        oxygen: oxygenValue,
        statusKey,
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
