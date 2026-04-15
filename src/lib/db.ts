export async function fetchJson(url: string, options?: RequestInit) {
  const response = await fetch(url, {
    ...options,
    headers: {
      "Content-Type": "application/json",
      ...options?.headers,
    },
  });
  if (!response.ok) {
    const error = await response.json();
    throw new Error(error.error || "API request failed");
  }
  return response.json();
}

export const db = {
  dashboard: {
    getStats: (address: string) => fetchJson(`/api/dashboard/stats?address=${address}`),
  },
  documents: {
    list: (address: string) => fetchJson(`/api/documents?address=${address}`),
    save: (data: any) => fetchJson("/api/documents", { method: "POST", body: JSON.stringify(data) }),
  },
  proofs: {
    list: (address: string) => fetchJson(`/api/proofs?address=${address}`),
    save: (data: any) => fetchJson("/api/proofs", { method: "POST", body: JSON.stringify(data) }),
  },
  activity: {
    list: (address: string) => fetchJson(`/api/activity?address=${address}`),
    log: (data: any) => fetchJson("/api/activity", { method: "POST", body: JSON.stringify(data) }),
  },
  wallets: {
    connect: (data: any) => fetchJson("/api/wallets", { method: "POST", body: JSON.stringify(data) }),
  },
  consents: {
    list: (address: string) => fetchJson(`/api/consents?address=${address}`),
    grant: (data: any) => fetchJson("/api/consents", { method: "POST", body: JSON.stringify(data) }),
    revoke: (id: string) => fetchJson("/api/consents", { method: "PATCH", body: JSON.stringify({ id }) }),
  },
};
