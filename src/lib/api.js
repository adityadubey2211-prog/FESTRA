async function request(path, options) {
  const response = await fetch(`/api${path}`, {
    headers: {
      'Content-Type': 'application/json',
      ...options?.headers,
    },
    ...options,
  });
  const payload = await response.json();

  if (!response.ok) {
    throw new Error(payload.detail || `Request failed (${response.status})`);
  }

  return payload;
}

export async function getScenarios() {
  return request('/scenarios');
}

export async function createSimulation(scenarioId) {
  return request('/simulations', {
    method: 'POST',
    body: JSON.stringify({ scenario_id: scenarioId }),
  });
}

export async function getRecentSimulations() {
  return request('/simulations?limit=5');
}
