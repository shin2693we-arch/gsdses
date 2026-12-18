export type ShippingStatus = 'FREE' | 'ADD_MORE' | 'PAID';

export interface CalculationSuccess {
  ok: true;
  regularPrice: number;
  discountAmount: number;
  freeShippingThreshold: number;
  paymentAmount: number;
  status: ShippingStatus;
  judgmentLabel: '무료배송' | '추가 구매 안내' | '배송비 부과';
  shortfall: number;
  shortfallMessage: string | null;
  progressPercent: number;
}

export interface CalculationError {
  ok: false;
  message: string;
}

export type CalculationOutcome = CalculationSuccess | CalculationError;

export const VALIDATION_ERROR_MESSAGE = '값을 확인해 주세요';
export const ADDITIONAL_PURCHASE_RANGE = 5000;

export function formatCurrencyNumber(value: number): string {
  return value.toLocaleString('ko-KR');
}

function parseNumericInput(raw: string): number | null {
  const trimmed = raw.trim();
  if (trimmed === '') {
    return null;
  }

  const normalized = trimmed.replace(/,/g, '');
  if (!/^-?\d+(\.\d+)?$/.test(normalized)) {
    return null;
  }

  const parsed = Number(normalized);
  if (!Number.isFinite(parsed)) {
    return null;
  }

  return parsed;
}

export function calculateShipping(
  regularPriceRaw: string,
  discountAmountRaw: string,
  freeShippingThresholdRaw: string,
): CalculationOutcome {
  const regularPrice = parseNumericInput(regularPriceRaw);
  const discountAmount = parseNumericInput(discountAmountRaw);
  const freeShippingThreshold = parseNumericInput(freeShippingThresholdRaw);

  if (
    regularPrice === null ||
    discountAmount === null ||
    freeShippingThreshold === null
  ) {
    return { ok: false, message: VALIDATION_ERROR_MESSAGE };
  }

  if (regularPrice < 0 || discountAmount < 0 || freeShippingThreshold < 0) {
    return { ok: false, message: VALIDATION_ERROR_MESSAGE };
  }

  if (discountAmount > regularPrice) {
    return { ok: false, message: VALIDATION_ERROR_MESSAGE };
  }

  const paymentAmount = Math.round((regularPrice - discountAmount) * 100) / 100;

  let status: ShippingStatus;
  let judgmentLabel: CalculationSuccess['judgmentLabel'];

  if (paymentAmount >= freeShippingThreshold) {
    status = 'FREE';
    judgmentLabel = '무료배송';
  } else if (
    paymentAmount >=
    freeShippingThreshold - ADDITIONAL_PURCHASE_RANGE
  ) {
    status = 'ADD_MORE';
    judgmentLabel = '추가 구매 안내';
  } else {
    status = 'PAID';
    judgmentLabel = '배송비 부과';
  }

  const shortfall =
    status === 'FREE'
      ? 0
      : Math.round((freeShippingThreshold - paymentAmount) * 100) / 100;

  const shortfallMessage =
    status === 'FREE'
      ? null
      : `${formatCurrencyNumber(shortfall)}원 더 구매하면 무료배송`;

  const progressPercent =
    freeShippingThreshold === 0
      ? 100
      : Math.min(100, Math.max(0, (paymentAmount / freeShippingThreshold) * 100));

  return {
    ok: true,
    regularPrice,
    discountAmount,
    freeShippingThreshold,
    paymentAmount,
    status,
    judgmentLabel,
    shortfall,
    shortfallMessage,
    progressPercent,
  };
}
