const missionScore = document.querySelector("#mission-score");
const missionStatus = document.querySelector("#mission-status");
const choices = document.querySelectorAll('.mission-game input[type="radio"]');

function updateMission() {
  const selectedChoices = Array.from(choices).filter((choice) => choice.checked);
  const score = selectedChoices.reduce((total, choice) => total + Number(choice.value), 0);
  const labels = selectedChoices.map((choice) => choice.dataset.label);

  missionScore.textContent = score;

  if (selectedChoices.length === 0) {
    missionStatus.textContent = "Select cards to begin mission planning.";
    return;
  }

  if (selectedChoices.length < 3) {
    missionStatus.textContent = `Planning ${labels.join(", ")}. Choose ${3 - selectedChoices.length} more card${selectedChoices.length === 2 ? "" : "s"}.`;
    return;
  }

  const rating = score >= 90 ? "Go for launch" : score >= 80 ? "Strong mission" : "Training run";
  missionStatus.textContent = `${rating}: ${labels.join(" + ")}.`;
}

choices.forEach((choice) => choice.addEventListener("change", updateMission));
updateMission();
