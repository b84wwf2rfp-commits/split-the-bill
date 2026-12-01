"use client";

import { useState } from "react";
import ThemeToggle from "./theme-toggle";

const TIP_PRESETS = [0, 15, 18, 20, 25];

const money = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
});

function toNumber(value: string): number {
  const n = parseFloat(value);
  return Number.isFinite(n) && n > 0 ? n : 0;
}

export default function Home() {
  const [bill, setBill] = useState("");
  const [taxPercent, setTaxPercent] = useState("");
  const [tipPercent, setTipPercent] = useState(18);
  const [customTip, setCustomTip] = useState("");
  const [people, setPeople] = useState(2);
  const [roundUp, setRoundUp] = useState(false);

  const subtotal = toNumber(bill);
  const tax = subtotal * (toNumber(taxPercent) / 100);
  const effectiveTip = customTip !== "" ? toNumber(customTip) : tipPercent;
  const tip = subtotal * (effectiveTip / 100);
  const total = subtotal + tax + tip;

  const exactPerPerson = people > 0 ? total / people : 0;
  const perPerson = roundUp ? Math.ceil(exactPerPerson) : exactPerPerson;
  const collected = perPerson * people;
  const extra = collected - total;

  function reset() {
    setBill("");
    setTaxPercent("");
    setTipPercent(18);
    setCustomTip("");
    setPeople(2);
    setRoundUp(false);
  }

  return (
    <main className="flex flex-1 items-start justify-center px-4 py-10 sm:py-16">
      <div className="w-full max-w-md">
        <header className="mb-6 flex items-start justify-between gap-4">
          <div>
            <h1 className="text-3xl font-semibold tracking-tight">
              Split the Bill
            </h1>
            <p className="mt-1 text-sm text-stone-500 dark:text-stone-400">
              Enter the bill, pick a tip, and see what everyone owes.
            </p>
          </div>
          <ThemeToggle />
        </header>

        <section className="rounded-2xl border border-stone-200 bg-white p-6 shadow-sm dark:border-stone-800 dark:bg-stone-900">
          <div className="space-y-5">
            <label className="block">
              <span className="text-sm font-medium text-stone-700 dark:text-stone-300">
                Bill amount
              </span>
              <div className="mt-1.5 flex items-center rounded-lg border border-stone-300 bg-stone-50 px-3 dark:border-stone-700 dark:bg-stone-950 focus-within:border-emerald-600 focus-within:ring-2 focus-within:ring-emerald-600/20">
                <span className="text-stone-400">$</span>
                <input
                  type="number"
                  inputMode="decimal"
                  min="0"
                  step="0.01"
                  placeholder="0.00"
                  value={bill}
                  onChange={(e) => setBill(e.target.value)}
                  className="w-full bg-transparent px-2 py-2.5 text-lg tabular-nums outline-none"
                />
              </div>
            </label>

            <label className="block">
              <span className="text-sm font-medium text-stone-700 dark:text-stone-300">
                Tax <span className="font-normal text-stone-400">(optional)</span>
              </span>
              <div className="mt-1.5 flex items-center rounded-lg border border-stone-300 bg-stone-50 px-3 dark:border-stone-700 dark:bg-stone-950 focus-within:border-emerald-600 focus-within:ring-2 focus-within:ring-emerald-600/20">
                <input
                  type="number"
                  inputMode="decimal"
                  min="0"
                  step="0.1"
                  placeholder="0"
                  value={taxPercent}
                  onChange={(e) => setTaxPercent(e.target.value)}
                  className="w-full bg-transparent py-2.5 tabular-nums outline-none"
                />
                <span className="text-stone-400">%</span>
              </div>
            </label>

            <fieldset>
              <legend className="text-sm font-medium text-stone-700 dark:text-stone-300">Tip</legend>
              <div className="mt-1.5 grid grid-cols-3 gap-2 sm:grid-cols-6">
                {TIP_PRESETS.map((p) => {
                  const active = customTip === "" && tipPercent === p;
                  return (
                    <button
                      key={p}
                      type="button"
                      onClick={() => {
                        setTipPercent(p);
                        setCustomTip("");
                      }}
                      className={`rounded-lg border py-2 text-sm font-medium tabular-nums transition-colors ${
                        active
                          ? "border-emerald-600 bg-emerald-600 text-white"
                          : "border-stone-300 bg-white text-stone-700 hover:border-stone-400 dark:border-stone-700 dark:bg-stone-900 dark:text-stone-300 dark:hover:border-stone-500"
                      }`}
                    >
                      {p}%
                    </button>
                  );
                })}
                <input
                  type="number"
                  inputMode="decimal"
                  min="0"
                  placeholder="Custom"
                  aria-label="Custom tip percent"
                  value={customTip}
                  onChange={(e) => setCustomTip(e.target.value)}
                  className={`rounded-lg border bg-transparent px-2 py-2 text-center text-sm tabular-nums outline-none placeholder:text-stone-400 ${
                    customTip !== ""
                      ? "border-emerald-600 ring-2 ring-emerald-600/20"
                      : "border-stone-300 dark:border-stone-700"
                  }`}
                />
              </div>
            </fieldset>

            <div>
              <span className="text-sm font-medium text-stone-700 dark:text-stone-300">
                Number of people
              </span>
              <div className="mt-1.5 flex items-center gap-3">
                <button
                  type="button"
                  aria-label="Remove a person"
                  onClick={() => setPeople((n) => Math.max(1, n - 1))}
                  disabled={people <= 1}
                  className="h-10 w-10 rounded-lg border border-stone-300 text-lg text-stone-700 hover:border-stone-400 dark:border-stone-700 dark:text-stone-300 dark:hover:border-stone-500 disabled:opacity-40"
                >
                  −
                </button>
                <span className="w-10 text-center text-xl font-semibold tabular-nums">
                  {people}
                </span>
                <button
                  type="button"
                  aria-label="Add a person"
                  onClick={() => setPeople((n) => Math.min(99, n + 1))}
                  className="h-10 w-10 rounded-lg border border-stone-300 text-lg text-stone-700 hover:border-stone-400 dark:border-stone-700 dark:text-stone-300 dark:hover:border-stone-500"
                >
                  +
                </button>
              </div>
            </div>

            <label className="flex cursor-pointer items-center gap-2 text-sm text-stone-700 dark:text-stone-300">
              <input
                type="checkbox"
                checked={roundUp}
                onChange={(e) => setRoundUp(e.target.checked)}
                className="h-4 w-4 accent-emerald-600"
              />
              Round each share up to the nearest dollar
            </label>
          </div>
        </section>

        <section className="mt-4 rounded-2xl bg-emerald-700 p-6 text-white shadow-sm dark:bg-emerald-800">
          <p className="text-sm text-emerald-100">Each person pays</p>
          <p className="mt-1 text-5xl font-semibold tabular-nums tracking-tight">
            {money.format(perPerson)}
          </p>

          <dl className="mt-5 space-y-1.5 border-t border-emerald-600 pt-4 dark:border-emerald-700 text-sm">
            <Row label="Subtotal" value={money.format(subtotal)} />
            <Row label={`Tax (${toNumber(taxPercent)}%)`} value={money.format(tax)} />
            <Row label={`Tip (${effectiveTip}%)`} value={money.format(tip)} />
            <Row label="Total" value={money.format(total)} strong />
            {roundUp && extra > 0.004 && (
              <Row label="Extra from rounding" value={money.format(extra)} />
            )}
          </dl>
        </section>

        <button
          type="button"
          onClick={reset}
          className="mt-4 w-full rounded-lg py-2 text-sm text-stone-500 hover:text-stone-800 dark:text-stone-400 dark:hover:text-stone-100"
        >
          Reset
        </button>
      </div>
    </main>
  );
}

function Row({
  label,
  value,
  strong = false,
}: {
  label: string;
  value: string;
  strong?: boolean;
}) {
  return (
    <div
      className={`flex justify-between tabular-nums ${
        strong ? "pt-1 font-semibold text-white" : "text-emerald-50"
      }`}
    >
      <dt>{label}</dt>
      <dd>{value}</dd>
    </div>
  );
}
