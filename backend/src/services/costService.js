const RATES = {
  vmHourly: 0.08,
  storageGbMonthly: 0.02,
  dataTransferGb: 0.12,
  databaseMonthly: 18,
};

function calculateCost(input) {
  const vmCount = Number(input.vmCount);
  const vmHours = Number(input.vmHours);
  const storageGb = Number(input.storageGb);
  const transferGb = Number(input.transferGb);
  const databaseUnits = Number(input.databaseUnits);

  const vmCost = vmCount * vmHours * RATES.vmHourly;
  const storageCost = storageGb * RATES.storageGbMonthly;
  const transferCost = transferGb * RATES.dataTransferGb;
  const databaseCost = databaseUnits * RATES.databaseMonthly;

  const total = vmCost + storageCost + transferCost + databaseCost;

  return {
    rates: RATES,
    breakdown: {
      virtualMachines: Number(vmCost.toFixed(2)),
      storage: Number(storageCost.toFixed(2)),
      dataTransfer: Number(transferCost.toFixed(2)),
      database: Number(databaseCost.toFixed(2)),
    },
    totalMonthlyCost: Number(total.toFixed(2)),
    disclaimer: "Fictional educational rates only. Not actual ABES or commercial cloud prices.",
  };
}

function compareConfigurations(input) {
  const basic = calculateCost({
    ...input,
    vmCount: 1,
    vmHours: 730,
    storageGb: input.storageGb,
    transferGb: input.transferGb,
    databaseUnits: input.databaseUnits,
  });
  const scalable = calculateCost({
    ...input,
    vmCount: 3,
    vmHours: 730,
    storageGb: input.storageGb,
    transferGb: input.transferGb,
    databaseUnits: input.databaseUnits,
  });

  return {
    basic: { name: "Basic configuration", ...basic },
    scalable: { name: "Scalable configuration", ...scalable },
    difference: Number((scalable.totalMonthlyCost - basic.totalMonthlyCost).toFixed(2)),
  };
}

module.exports = {
  calculateCost,
  compareConfigurations,
};
