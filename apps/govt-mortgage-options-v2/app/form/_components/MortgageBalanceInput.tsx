"use client"

import { useMemo } from "react"

const BAL_MIN = 0
const BAL_MAX = 1_075_000
const BAL_STEP = 5_000

function clampBalance(value: number, max = BAL_MAX): number {
  if (!Number.isFinite(value) || value < 0) return BAL_MIN
  const cappedMax = Math.max(BAL_MIN, Math.min(BAL_MAX, max))
  const rounded = Math.round(value / BAL_STEP) * BAL_STEP
  return Math.min(cappedMax, Math.max(BAL_MIN, rounded))
}

function formatBalance(value: number): string {
  if (value <= 0) return "Paid off"
  if (value >= BAL_MAX) return `$${BAL_MAX.toLocaleString("en-US")}+`
  return `$${value.toLocaleString("en-US")}`
}

interface MortgageBalanceInputProps {
  value: number
  onChange: (value: number) => void
  maxValue?: number
}

export function MortgageBalanceInput({
  value,
  onChange,
  maxValue = BAL_MAX,
}: MortgageBalanceInputProps) {
  const sliderMax = Math.max(BAL_MIN, Math.min(BAL_MAX, maxValue))
  const safeValue = useMemo(
    () => clampBalance(value, sliderMax),
    [value, sliderMax],
  )
  const pct = sliderMax > 0 ? (safeValue / sliderMax) * 100 : 0

  return (
    <div className="space-y-5">
      <div className="flex items-baseline justify-center gap-1 py-1">
        <span className="text-[2rem] font-extrabold text-[#249E45] font-inter leading-none">
          {formatBalance(safeValue)}
        </span>
      </div>

      <div className="space-y-3 px-1">
        <style>{`
          #mortgageBalanceSlider {
            -webkit-tap-highlight-color: transparent;
            touch-action: none;
          }
          #mortgageBalanceSlider::-webkit-slider-thumb {
            -webkit-appearance: none;
            height: 22px; width: 22px; border-radius: 50%;
            background: #249E45; border: 3px solid white;
            box-shadow: 0 1px 6px rgba(36,158,69,0.45); cursor: pointer;
          }
          #mortgageBalanceSlider::-moz-range-thumb {
            height: 22px; width: 22px; border-radius: 50%;
            background: #249E45; border: 3px solid white;
            box-shadow: 0 1px 6px rgba(36,158,69,0.45); cursor: pointer;
          }
          @media (max-width: 768px), (hover: none) {
            #mortgageBalanceSlider::-webkit-slider-thumb {
              height: 28px; width: 28px; border-width: 3px;
            }
            #mortgageBalanceSlider::-moz-range-thumb {
              height: 28px; width: 28px; border-width: 3px;
            }
          }
        `}</style>
        <input
          id="mortgageBalanceSlider"
          type="range"
          min={BAL_MIN}
          max={sliderMax}
          step={BAL_STEP}
          value={safeValue}
          onChange={(e) => onChange(clampBalance(Number(e.target.value), sliderMax))}
          className="h-2 w-full min-h-[44px] cursor-pointer appearance-none rounded-full outline-none accent-[#249E45] sm:min-h-0"
          style={{
            background: `linear-gradient(to right, #249E45 ${pct}%, #D8F0E0 ${pct}%)`,
          }}
          aria-label="Estimated primary mortgage balance"
        />
        <div className="flex justify-between font-inter text-[11px] text-gray-400">
          <span>$0 (Paid off)</span>
          <span>
            {sliderMax >= BAL_MAX
              ? `$${BAL_MAX.toLocaleString("en-US")}+`
              : `$${sliderMax.toLocaleString("en-US")}`}
          </span>
        </div>
      </div>
    </div>
  )
}

export { BAL_MIN, BAL_MAX, clampBalance, formatBalance }
