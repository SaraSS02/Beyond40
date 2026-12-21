import { useState, useEffect } from "react";

export type Remote<T> =
  | { status: "idle" }
  | { status: "loading" }
  | { status: "error"; message: string }
  | { status: "ready"; data: T };

export function useRemote<T>(url: string | null): Remote<T> {
  const [state, setState] = useState<Remote<T>>({ status: "idle" });
  useEffect(() => {
    if (!url) return;
    const ctrl = new AbortController();
    setState({ status: "loading" });
    fetch(url, { signal: ctrl.signal })
      .then(r => {
        if (!r.ok) throw new Error("HTTP " + r.status);
        return r.json();
      })
      .then(data => setState({ status: "ready", data }))
      .catch(e => {
        if (e.name !== "AbortError")
          setState({ status: "error", message: e.message });
      });
    return () => ctrl.abort();
  }, [url]);
  return state;
}