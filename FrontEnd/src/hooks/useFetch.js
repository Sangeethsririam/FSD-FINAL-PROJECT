import { useState, useEffect } from "react";
import api from "../services/api";

export default function useFetch(endpoint, options) {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    let mounted = true;
    setLoading(true);

    api(endpoint, options)
      .then((res) => mounted && setData(res.data))
      .catch((err) => {
        console.error("Fetch error:", err.message);
        if (mounted) setError(err.message);
      })
      .finally(() => mounted && setLoading(false));

    return () => (mounted = false);
  }, [endpoint]);

  return { data, loading, error };
}
