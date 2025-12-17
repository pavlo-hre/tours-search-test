export const delay = (ms: number): Promise<void> => {
  return new Promise(resolve => setTimeout(resolve, ms));
};

export const waitUntil = async (isoDate: string, safetyMargin = 0): Promise<void> => {
  const targetTime = new Date(isoDate).getTime();
  const now = Date.now();
  const delayMs = Math.max(0, targetTime - now + safetyMargin);

  if (delayMs > 0) {
    await delay(delayMs);
  }
};
