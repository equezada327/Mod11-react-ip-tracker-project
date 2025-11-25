import { useState } from "react";

export function useIpData() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const fetchIpData = async (ip) => {
    setLoading(true);
    setError(null);

    try {
      // Use your API key from .env
      const response = await fetch(
        `https://geo.ipify.org/api/v2/country,city?apiKey=${import.meta.env.VITE_IPIFY_KEY}&ipAddress=${ip}`
      );

      if (!response.ok) {
        throw new Error("Failed to fetch IP data");
      }

      const result = await response.json();
      setData(result);
    } catch (err) {
      setError(err.message);
      setData(null);
    } finally {
      setLoading(false);
    }
  };

  return { data, loading, error, fetchIpData };
}
