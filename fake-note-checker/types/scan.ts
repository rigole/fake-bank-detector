export type ScanVerdict = 'authentic' | 'suspect' | 'unrecognized';

export type RecentScan = {
  id: string;
  denomination: number;
  scannedAt: string;
  verdict: ScanVerdict;
};
