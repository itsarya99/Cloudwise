const test = require("node:test");
const assert = require("node:assert/strict");
const app = require("../src/app");

let server;
let baseUrl;

test.before(async () => {
  await new Promise((resolve) => {
    server = app.listen(0, "127.0.0.1", () => {
      baseUrl = `http://127.0.0.1:${server.address().port}`;
      resolve();
    });
  });
});

test.after(async () => {
  await new Promise((resolve) => server.close(resolve));
});

async function post(path, body) {
  const response = await fetch(`${baseUrl}${path}`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });
  return {
    status: response.status,
    body: await response.json(),
  };
}

test("GET /health returns a running backend response", async () => {
  const response = await fetch(`${baseUrl}/health`);
  const body = await response.json();

  assert.equal(response.status, 200);
  assert.equal(body.status, "ok");
  assert.equal(body.message, "CloudWise backend is running.");
});

test("POST service-model recommends IaaS for high-control expert input", async () => {
  const result = await post("/api/recommendation/service-model", {
    applicationType: "custom",
    users: "500",
    budget: "medium",
    expertise: "high",
    control: "high",
    maintenance: "low",
    security: "high",
  });

  assert.equal(result.status, 200);
  assert.equal(result.body.data.recommendedModel, "IaaS");
  assert.ok(result.body.data.explanation.length > 20);
});

test("POST deployment-model recommends a deployment", async () => {
  const result = await post("/api/recommendation/deployment-model", {
    budget: "medium",
    security: "high",
    sensitivity: "high",
    scalability: "high",
    organization: "single",
  });

  assert.equal(result.status, 200);
  assert.equal(result.body.data.recommendedModel, "Private Cloud");
});

test("POST cost-calculate returns breakdown and comparison", async () => {
  const result = await post("/api/cost/calculate", {
    vmCount: 2,
    vmHours: 730,
    storageGb: 100,
    transferGb: 50,
    databaseUnits: 1,
  });

  assert.equal(result.status, 200);
  assert.equal(result.body.data.basic.totalMonthlyCost, 84.4);
  assert.ok(result.body.data.basic.breakdown.virtualMachines > 0);
  assert.ok(result.body.data.scalable.totalMonthlyCost > result.body.data.basic.totalMonthlyCost);
});

test("POST scaling-simulate creates 24 hourly records and respects limits", async () => {
  const result = await post("/api/scaling/simulate", {
    minimumInstances: 2,
    maximumInstances: 6,
    initialInstances: 3,
    trafficMultiplier: 1,
  });

  assert.equal(result.status, 200);
  assert.equal(result.body.data.timeline.length, 24);
  assert.ok(result.body.data.timeline.every((item) => item.instances >= 2));
  assert.ok(result.body.data.timeline.every((item) => item.instances <= 6));
});

test("POST cost-calculate rejects invalid input", async () => {
  const result = await post("/api/cost/calculate", {
    vmCount: -1,
    vmHours: 730,
    storageGb: 100,
    transferGb: 50,
    databaseUnits: 1,
  });

  assert.equal(result.status, 400);
  assert.equal(result.body.success, false);
});
