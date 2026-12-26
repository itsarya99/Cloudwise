const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5000";

export async function apiRequest(path, options = {}) {
  const response = await fetch(`${API_URL}${path}`, {
    headers: {
      "Content-Type": "application/json",
      ...options.headers,
    },
    ...options,
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || "The server returned an error.");
  }

  return data.data;
}

export function getHealth() {
  return apiRequest("/health");
}

export function recommendServiceModel(form) {
  return apiRequest("/api/recommendation/service-model", {
    method: "POST",
    body: JSON.stringify(form),
  });
}

export function recommendDeploymentModel(form) {
  return apiRequest("/api/recommendation/deployment-model", {
    method: "POST",
    body: JSON.stringify(form),
  });
}

export function calculateCost(form) {
  return apiRequest("/api/cost/calculate", {
    method: "POST",
    body: JSON.stringify(form),
  });
}

export function simulateScaling(form) {
  return apiRequest("/api/scaling/simulate", {
    method: "POST",
    body: JSON.stringify(form),
  });
}
