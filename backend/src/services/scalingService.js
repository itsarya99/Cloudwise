function simulateScaling(input) {
  const {
    minimumInstances = 1,
    maximumInstances = 10,
    initialInstances = minimumInstances,
    trafficMultiplier = 1,
  } = input;

  let instances = Math.max(minimumInstances, Math.min(maximumInstances, initialInstances));
  const timeline = [];
  const events = [];

  for (let hour = 0; hour < 24; hour += 1) {
    const traffic = Math.round(
      (130 + 80 * Math.sin((hour - 6) * (Math.PI / 12)) + 25 * Math.sin(hour * 0.8)) *
        trafficMultiplier,
    );
    const safeTraffic = Math.max(20, traffic);
    const cpu = Math.max(10, Math.min(95, 26 + safeTraffic / 5 + instances * 1.5));
    let action = "unchanged";

    if (cpu > 70 && instances < maximumInstances) {
      instances += 1;
      action = "scale-up";
      events.push({ hour, action, instances, cpu: Number(cpu.toFixed(1)) });
    } else if (cpu < 30 && instances > minimumInstances) {
      instances -= 1;
      action = "scale-down";
      events.push({ hour, action, instances, cpu: Number(cpu.toFixed(1)) });
    }

    timeline.push({
      hour,
      label: `${String(hour).padStart(2, "0")}:00`,
      traffic: safeTraffic,
      cpu: Number(cpu.toFixed(1)),
      instances,
      action,
    });
  }

  const costPerInstanceHour = 0.08;
  const infrastructureCost = Number((instances * 24 * costPerInstanceHour).toFixed(2));

  return {
    timeline,
    events,
    currentInstances: instances,
    peakCpu: Math.max(...timeline.map((item) => item.cpu)),
    averageCpu: Number(
      (timeline.reduce((sum, item) => sum + item.cpu, 0) / timeline.length).toFixed(1),
    ),
    infrastructureCost,
    costDisclaimer: "Fictional educational cost based on a $0.08 instance-hour rate.",
  };
}

module.exports = {
  simulateScaling,
};
