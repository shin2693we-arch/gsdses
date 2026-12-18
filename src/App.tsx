/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { FormEvent, useState } from 'react';
import {
  AlertCircle,
  Calculator,
  CheckCircle2,
  RotateCcw,
  ShoppingBag,
  Truck,
} from 'lucide-react';
import {
  calculateShipping,
  CalculationOutcome,
  formatCurrencyNumber,
  ShippingStatus,
} from './utils/shippingCalculator';

interface PresetCase {
  label: string;
  regularPrice: string;
  discountAmount: string;
  freeShippingThreshold: string;
}

const EXAMPLE_CASES: PresetCase[] = [
  {
    label: '무료배송 예시',
    regularPrice: '35000',
    discountAmount: '5000',
    freeShippingThreshold: '30000',
  },
  {
    label: '추가 구매 안내 예시',
    regularPrice: '30000',
    discountAmount: '3000',
    freeShippingThreshold: '30000',
  },
  {
    label: '배송비 부과 예시',
    regularPrice: '25000',
    discountAmount: '5000',
    freeShippingThreshold: '30000',
  },
];

const STATUS_STYLES: Record<
  ShippingStatus,
  {
    textClass: string;
    surfaceClass: string;
    barClass: string;
    Icon: typeof CheckCircle2;
  }
> = {
  FREE: {
    textClass: 'text-emerald-700',
    surfaceClass: 'bg-emerald-50/90',
    barClass: 'fill-emerald-600',
    Icon: CheckCircle2,
  },
  ADD_MORE: {
    textClass: 'text-amber-700',
    surfaceClass: 'bg-amber-50/90',
    barClass: 'fill-amber-500',
    Icon: ShoppingBag,
  },
  PAID: {
    textClass: 'text-rose-700',
    surfaceClass: 'bg-rose-50/90',
    barClass: 'fill-rose-600',
    Icon: Truck,
  },
};

export default function App() {
  const [regularPrice, setRegularPrice] = useState<string>('');
  const [discountAmount, setDiscountAmount] = useState<string>('');
  const [freeShippingThreshold, setFreeShippingThreshold] = useState<string>('');
  const [outcome, setOutcome] = useState<CalculationOutcome | null>(null);

  const handleCalculate = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setOutcome(
      calculateShipping(regularPrice, discountAmount, freeShippingThreshold),
    );
  };

  const handleReset = () => {
    setRegularPrice('');
    setDiscountAmount('');
    setFreeShippingThreshold('');
    setOutcome(null);
  };

  const applyPreset = (preset: PresetCase) => {
    setRegularPrice(preset.regularPrice);
    setDiscountAmount(preset.discountAmount);
    setFreeShippingThreshold(preset.freeShippingThreshold);
    setOutcome(
      calculateShipping(
        preset.regularPrice,
        preset.discountAmount,
        preset.freeShippingThreshold,
      ),
    );
  };

  return (
    <div className="min-h-screen bg-[#F7F8FA] text-slate-900 flex flex-col">
      {/* 필수 제작자 표기 포함 맨 위 제목 줄 */}
      <header className="w-full bg-white border-b border-slate-200">
        <div className="max-w-5xl mx-auto px-5 sm:px-8 h-16 flex flex-row items-center justify-between gap-4">
          <h1 className="text-base sm:text-xl font-bold tracking-tight text-slate-900 whitespace-nowrap truncate">
            무료배송.결제 금액 계산기(B형)
          </h1>
          <span className="text-xs sm:text-sm font-semibold text-slate-700 whitespace-nowrap shrink-0">
            제작자: 신동현
          </span>
        </div>
      </header>

      <main className="flex-1 w-full max-w-5xl mx-auto px-5 sm:px-8 py-8 sm:py-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* 왼쪽: 입력 폼 */}
          <section
            aria-labelledby="input-section-title"
            className="lg:col-span-6 bg-white border border-slate-200 rounded-xl p-6 sm:p-8"
          >
            <div className="mb-6">
              <h2
                id="input-section-title"
                className="text-lg font-semibold text-slate-900 tracking-tight"
              >
                금액 입력
              </h2>
              <p className="mt-1 text-sm text-slate-500">
                상품 정가, 할인 금액, 무료배송 기준을 입력한 뒤 계산하기 버튼을 눌러주세요.
              </p>
            </div>

            <form onSubmit={handleCalculate} noValidate className="space-y-5">
              <div>
                <label
                  htmlFor="regular-price"
                  className="block text-sm font-medium text-slate-800 mb-1.5"
                >
                  상품 정가
                </label>
                <div className="relative">
                  <input
                    id="regular-price"
                    name="regularPrice"
                    type="number"
                    inputMode="numeric"
                    value={regularPrice}
                    onChange={(e) => setRegularPrice(e.target.value)}
                    placeholder="예: 35000"
                    className="w-full h-12 pl-4 pr-11 text-base font-mono tabular-nums text-slate-900 bg-white border border-slate-300 rounded-lg placeholder:font-sans placeholder:text-slate-400 focus:outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-600/15 transition-colors"
                  />
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-y-0 right-4 flex items-center text-sm text-slate-500"
                  >
                    원
                  </span>
                </div>
              </div>

              <div>
                <label
                  htmlFor="discount-amount"
                  className="block text-sm font-medium text-slate-800 mb-1.5"
                >
                  할인 금액
                </label>
                <div className="relative">
                  <input
                    id="discount-amount"
                    name="discountAmount"
                    type="number"
                    inputMode="numeric"
                    value={discountAmount}
                    onChange={(e) => setDiscountAmount(e.target.value)}
                    placeholder="예: 5000"
                    className="w-full h-12 pl-4 pr-11 text-base font-mono tabular-nums text-slate-900 bg-white border border-slate-300 rounded-lg placeholder:font-sans placeholder:text-slate-400 focus:outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-600/15 transition-colors"
                  />
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-y-0 right-4 flex items-center text-sm text-slate-500"
                  >
                    원
                  </span>
                </div>
              </div>

              <div>
                <label
                  htmlFor="free-shipping-threshold"
                  className="block text-sm font-medium text-slate-800 mb-1.5"
                >
                  무료배송 기준
                </label>
                <div className="relative">
                  <input
                    id="free-shipping-threshold"
                    name="freeShippingThreshold"
                    type="number"
                    inputMode="numeric"
                    value={freeShippingThreshold}
                    onChange={(e) => setFreeShippingThreshold(e.target.value)}
                    placeholder="예: 30000"
                    className="w-full h-12 pl-4 pr-11 text-base font-mono tabular-nums text-slate-900 bg-white border border-slate-300 rounded-lg placeholder:font-sans placeholder:text-slate-400 focus:outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-600/15 transition-colors"
                  />
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-y-0 right-4 flex items-center text-sm text-slate-500"
                  >
                    원
                  </span>
                </div>
              </div>

              <div className="pt-2 flex items-center gap-3">
                <button
                  type="submit"
                  className="flex-1 h-12 px-6 inline-flex items-center justify-center gap-2 text-sm font-semibold text-white bg-blue-700 hover:bg-blue-800 active:bg-blue-900 rounded-lg transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2 whitespace-nowrap cursor-pointer"
                >
                  <Calculator className="w-4 h-4 shrink-0" aria-hidden="true" />
                  계산하기
                </button>
                <button
                  type="button"
                  onClick={handleReset}
                  className="h-12 px-4 inline-flex items-center justify-center gap-1.5 text-sm font-medium text-slate-600 hover:text-slate-900 bg-slate-100 hover:bg-slate-200/80 rounded-lg transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-400 focus-visible:ring-offset-2 whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <RotateCcw className="w-4 h-4 shrink-0" aria-hidden="true" />
                  초기화
                </button>
              </div>
            </form>

            <div className="mt-7 pt-5 border-t border-slate-100">
              <div className="flex flex-wrap items-center gap-x-2 gap-y-2 text-xs text-slate-500">
                <span className="font-medium text-slate-600 whitespace-nowrap">
                  빠른 예시 입력:
                </span>
                {EXAMPLE_CASES.map((preset) => (
                  <button
                    key={preset.label}
                    type="button"
                    onClick={() => applyPreset(preset)}
                    className="px-2.5 py-1.5 text-xs font-medium text-slate-700 hover:text-blue-700 bg-slate-50 hover:bg-blue-50 border border-slate-200 hover:border-blue-200 rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    {preset.label}
                  </button>
                ))}
              </div>
            </div>
          </section>

          {/* 오른쪽: 계산 결과 및 판정 기준 */}
          <section
            aria-labelledby="result-section-title"
            aria-live="polite"
            className="lg:col-span-6 bg-white border border-slate-200 rounded-xl p-6 sm:p-8"
          >
            <h2
              id="result-section-title"
              className="text-lg font-semibold text-slate-900 tracking-tight mb-6"
            >
              계산 결과
            </h2>

            {outcome === null && (
              <div className="py-10 text-center border-y border-slate-100">
                <p className="text-sm font-medium text-slate-700">
                  아직 계산된 결과가 없습니다.
                </p>
                <p className="mt-1.5 text-sm text-slate-500">
                  왼쪽 입력칸에 금액을 입력하고 ‘계산하기’를 누르면 결제 금액과 무료배송 판정이 표시됩니다.
                </p>
              </div>
            )}

            {outcome !== null && !outcome.ok && (
              <div
                role="alert"
                className="p-5 rounded-lg bg-rose-50/90"
              >
                <div className="flex items-start gap-3">
                  <AlertCircle
                    className="w-5 h-5 text-rose-600 shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="text-base font-semibold text-rose-800">
                      {outcome.message}
                    </p>
                    <p className="mt-1 text-sm text-rose-700/90">
                      모든 항목은 빈칸 없이 0 이상의 숫자로 입력해야 하며, 할인 금액은 상품 정가보다 클 수 없습니다.
                    </p>
                  </div>
                </div>
              </div>
            )}

            {outcome !== null && outcome.ok && (() => {
              const style = STATUS_STYLES[outcome.status];
              const StatusIcon = style.Icon;

              return (
                <div className="space-y-6">
                  {/* 핵심 결과: 결제 금액 + 판정 + 부족분 안내 */}
                  <div className={`p-5 rounded-lg ${style.surfaceClass}`}>
                    <div className="flex flex-wrap items-baseline justify-between gap-4">
                      <div>
                        <p className="text-xs font-medium text-slate-600">
                          결제 금액
                        </p>
                        <p className="mt-1 text-3xl font-bold font-mono tabular-nums tracking-tight text-slate-900">
                          {formatCurrencyNumber(outcome.paymentAmount)}
                          <span className="ml-1 text-lg font-sans font-semibold text-slate-700">
                            원
                          </span>
                        </p>
                      </div>

                      <div className="text-right">
                        <p className="text-xs font-medium text-slate-600">
                          배송 판정
                        </p>
                        <div
                          className={`mt-1.5 inline-flex items-center gap-1.5 text-lg font-bold ${style.textClass}`}
                        >
                          <StatusIcon
                            className="w-5 h-5 shrink-0"
                            aria-hidden="true"
                          />
                          <span>{outcome.judgmentLabel}</span>
                        </div>
                      </div>
                    </div>

                    {outcome.shortfallMessage && (
                      <div className="mt-4 pt-3.5 border-t border-slate-900/10 flex flex-wrap items-center justify-between gap-2">
                        <p className={`text-sm font-semibold ${style.textClass}`}>
                          {outcome.shortfallMessage}
                        </p>
                        <span className="text-xs font-mono tabular-nums text-slate-600 whitespace-nowrap shrink-0">
                          부족 금액 {formatCurrencyNumber(outcome.shortfall)}원
                        </span>
                      </div>
                    )}
                  </div>

                  {/* 무료배송 기준 달성률 바 */}
                  <div>
                    <div className="flex items-center justify-between text-xs text-slate-600 mb-2">
                      <span>무료배송 기준 충족 현황</span>
                      <span className="font-mono tabular-nums font-medium text-slate-800">
                        {formatCurrencyNumber(outcome.paymentAmount)}원 /{' '}
                        {formatCurrencyNumber(outcome.freeShippingThreshold)}원
                      </span>
                    </div>
                    <div
                      role="progressbar"
                      aria-label="무료배송 기준 달성률"
                      aria-valuemin={0}
                      aria-valuemax={100}
                      aria-valuenow={Math.round(outcome.progressPercent)}
                      className="w-full h-2 rounded-full overflow-hidden bg-slate-100"
                    >
                      <svg
                        className="w-full h-full block"
                        viewBox="0 0 100 8"
                        preserveAspectRatio="none"
                        aria-hidden="true"
                      >
                        <rect
                          x="0"
                          y="0"
                          width={outcome.progressPercent}
                          height="8"
                          className={style.barClass}
                        />
                      </svg>
                    </div>
                  </div>

                  {/* 상세 계산 내역 */}
                  <dl className="divide-y divide-slate-100 text-sm border-t border-slate-100">
                    <div className="py-2.5 flex items-center justify-between">
                      <dt className="text-slate-600">상품 정가</dt>
                      <dd className="font-mono tabular-nums font-medium text-slate-900">
                        {formatCurrencyNumber(outcome.regularPrice)}원
                      </dd>
                    </div>
                    <div className="py-2.5 flex items-center justify-between">
                      <dt className="text-slate-600">할인 금액</dt>
                      <dd className="font-mono tabular-nums font-medium text-slate-900">
                        -{formatCurrencyNumber(outcome.discountAmount)}원
                      </dd>
                    </div>
                    <div className="py-2.5 flex items-center justify-between">
                      <dt className="font-semibold text-slate-900">결제 금액</dt>
                      <dd className="font-mono tabular-nums font-bold text-slate-900">
                        {formatCurrencyNumber(outcome.paymentAmount)}원
                      </dd>
                    </div>
                    <div className="py-2.5 flex items-center justify-between">
                      <dt className="text-slate-600">무료배송 기준</dt>
                      <dd className="font-mono tabular-nums font-medium text-slate-900">
                        {formatCurrencyNumber(outcome.freeShippingThreshold)}원
                      </dd>
                    </div>
                  </dl>
                </div>
              );
            })()}

            {/* 판정 규칙 요약 */}
            <div className="mt-7 pt-5 border-t border-slate-100">
              <h3 className="text-xs font-semibold text-slate-700 mb-3">
                판정 기준 안내
              </h3>
              <ul className="space-y-2 text-xs text-slate-600">
                <li className="flex items-center justify-between gap-4">
                  <span className="font-semibold text-emerald-700 whitespace-nowrap">
                    무료배송
                  </span>
                  <span className="font-mono tabular-nums text-right">
                    결제 금액 ≥ 무료배송 기준
                  </span>
                </li>
                <li className="flex items-center justify-between gap-4">
                  <span className="font-semibold text-amber-700 whitespace-nowrap">
                    추가 구매 안내
                  </span>
                  <span className="font-mono tabular-nums text-right">
                    기준 - 5,000원 ≤ 결제 금액 &lt; 기준
                  </span>
                </li>
                <li className="flex items-center justify-between gap-4">
                  <span className="font-semibold text-rose-700 whitespace-nowrap">
                    배송비 부과
                  </span>
                  <span className="font-mono tabular-nums text-right">
                    결제 금액 &lt; 기준 - 5,000원
                  </span>
                </li>
              </ul>
            </div>
          </section>
        </div>
      </main>
    </div>
  );
}
