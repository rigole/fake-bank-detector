// Résultats factices : le modèle IA n'existe pas encore
import type { ScanResult, ScanVerdict } from '../types/scan';

const MOCK_RESULTS: Record<ScanVerdict, Omit<ScanResult, 'denomination'>> = {
  authentic: {
    verdict: 'authentic',
    score: 92,
    checks: [
      { id: 'securityThread', status: 'ok' },
      { id: 'watermark', status: 'ok' },
      { id: 'texture', status: 'ok' },
      { id: 'colors', status: 'review' },
    ],
  },
  suspect: {
    verdict: 'suspect',
    score: 34,
    checks: [
      { id: 'securityThread', status: 'review' },
      { id: 'watermark', status: 'review' },
      { id: 'texture', status: 'ok' },
      { id: 'colors', status: 'review' },
    ],
  },
  unrecognized: {
    verdict: 'unrecognized',
    score: null,
    checks: [
      { id: 'securityThread', status: 'review' },
      { id: 'watermark', status: 'review' },
      { id: 'texture', status: 'review' },
      { id: 'colors', status: 'review' },
    ],
  },
};

export function getMockResult(verdict: ScanVerdict, denomination: number | null): ScanResult {
  return {
    ...MOCK_RESULTS[verdict],
    denomination: verdict === 'unrecognized' ? null : denomination,
  };
}
