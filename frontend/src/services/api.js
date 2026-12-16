
const API_BASE_URL = "http://127.0.0.1:5000";

// Backend health check
export async function getHealth() {
  const response = await fetch(`${API_BASE_URL}/api/health`);

  if (!response.ok) {
    throw new Error("Backend connection failed");
  }

  return response.json();
}

// Fetch dashboard summary
export async function getSummary() {
  const response = await fetch(`${API_BASE_URL}/api/summary`);

  if (!response.ok) {
    throw new Error("Unable to fetch cloud cost data");
  }

  return response.json();
}

// Fetch provider-wise cloud costs
export async function getProviders() {
  const response = await fetch(`${API_BASE_URL}/api/providers`);

  if (!response.ok) {
    throw new Error("Failed to fetch provider costs");
  }

  const data = await response.json();
  return data.providers;
}
// Fetch service-wise cloud costs
export async function getServices() {
  const response = await fetch(`${API_BASE_URL}/api/services`);

  if (!response.ok) {
    throw new Error("Failed to fetch services");
  }

  const data = await response.json();
  return data.services;
}