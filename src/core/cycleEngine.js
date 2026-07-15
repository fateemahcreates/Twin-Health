export function getCyclePhase(dayOfCycle) {
  if (dayOfCycle >= 1 && dayOfCycle <= 5) {
    return {
      phase: "Menstrual 🩸",
      energy: "Low",
      mood: "Sensitive",
      message:
        "Your body is resting and recovering. Focus on rest and comfort.",
      recommendation: [
        "Rest more",
        "Hydrate well",
        "Light movement only",
      ],
    };
  }

  if (dayOfCycle >= 6 && dayOfCycle <= 13) {
    return {
      phase: "Follicular 🌱",
      energy: "Rising",
      mood: "Positive",
      message:
        "Your energy is increasing. Great time for focus and new habits.",
      recommendation: [
        "Start new goals",
        "Exercise",
        "Be productive",
      ],
    };
  }

  if (dayOfCycle >= 14 && dayOfCycle <= 16) {
    return {
      phase: "Ovulation 🔥",
      energy: "Peak",
      mood: "Confident",
      message:
        "Your body is at peak energy and social confidence.",
      recommendation: [
        "Social activities",
        "High performance tasks",
        "Workouts",
      ],
    };
  }

  return {
    phase: "Luteal 🌙",
    energy: "Declining",
    mood: "Sensitive",
    message:
      "Your body is slowing down. Focus on balance and rest.",
    recommendation: [
      "Slow down",
      "Reduce stress",
      "Sleep earlier",
    ],
  };
}