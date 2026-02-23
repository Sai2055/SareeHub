import { useEffect, useState } from "react";

export default function useCarosal(prop) {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    if (prop.length === 0) return; // ✅ prevent error

    const interval = setInterval(() => {
      setCurrent((prev) => (prev + 1) % prop.length);
    }, 3000);

    return () => clearInterval(interval);
  }, [prop.length]);

  return current;
}
