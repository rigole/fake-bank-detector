export type ScanVerdict = 'authentic' | 'suspect' | 'unrecognized';

export const SCAN_VERDICTS: readonly ScanVerdict[] = ['authentic', 'suspect', 'unrecognized'];

export function isScanVerdict(value: unknown): value is ScanVerdict {
  return typeof value === 'string' && (SCAN_VERDICTS as readonly string[]).includes(value);
}

export type RecentScan = {
  id: string;
  denomination: number;
  scannedAt: string;
  verdict: ScanVerdict;
};

export type SecurityCheckId = 'securityThread' | 'watermark' | 'texture' | 'colors';

// 'review' = « à vérifier » (orange)
export type SecurityCheckStatus = 'ok' | 'review';

export type SecurityCheck = {
  id: SecurityCheckId;
  status: SecurityCheckStatus;
};

export type ScanResult = {
  verdict: ScanVerdict;
  // score sur 100, null quand le billet n'est pas reconnu
  score: number | null;
  // valeur du billet en FCFA, null quand le billet n'est pas reconnu
  denomination: number | null;
  checks: readonly SecurityCheck[];
};
