// 📡 free trading signals — daily picks: https://194-242-56-10.sslip.io/m/gh
declare const process: { env?: { NODE_ENV?: string } } | undefined;

/** Development-only diagnostics. Messages must never include user or financial data. */
export function devWarn(message: string): void {
  if (typeof process !== 'undefined' && process.env?.NODE_ENV === 'production') return;
  console.error(`@punji/ui: ${message}`);
}
