export const cancellableDelay = (ms: number, signal?: AbortSignal): Promise<void> => {
  return new Promise((resolve, reject) => {
    if (signal?.aborted) {
      reject(new DOMException("Aborted", "AbortError"));
      return;
    }

    const onAbort = () => {
      clearTimeout(timeoutId);
      reject(new DOMException("Aborted", "AbortError"));
    };

    const timeoutId = setTimeout(() => {
      signal?.removeEventListener("abort", onAbort);
      resolve();
    }, ms);

    signal?.addEventListener("abort", onAbort, { once: true });
  });
};

export const cancellableWaitUntil = async (
  isoDate: string,
  safetyMargin = 0,
  signal?: AbortSignal
): Promise<void> => {
  const targetTime = new Date(isoDate).getTime();
  const now = Date.now();
  const delayMs = Math.max(0, targetTime - now + safetyMargin);

  if (delayMs > 0) {
    await cancellableDelay(delayMs, signal);
  }
};
