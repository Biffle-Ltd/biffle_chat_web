import { useEffect, useState } from "react";
import { fetchPlatformStats, type PlatformStats } from "../services/platformStats";
import { apiUri } from "../utility/constants";

/** One fetch for the current page. Null after settle means the snapshot cannot be shown. */
export function usePlatformStats(): {
  snapshot: PlatformStats | null;
  settled: boolean;
} {
  const [snapshot, setSnapshot] = useState<PlatformStats | null>(null);
  const [settled, setSettled] = useState(false);

  useEffect(() => {
    const controller = new AbortController();
    let cancelled = false;
    fetchPlatformStats(apiUri, controller.signal).then((stats) => {
      if (cancelled) return;
      setSnapshot(stats);
      setSettled(true);
    });
    return () => {
      cancelled = true;
      controller.abort();
    };
  }, []);

  return { snapshot, settled };
}
