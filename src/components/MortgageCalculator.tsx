import React, { useState } from 'react';
import { Calculator, DollarSign, Percent, Calendar, PieChart, ShieldCheck } from 'lucide-react';
import { formatCurrency } from '../utils/currency';

interface MortgageCalculatorProps {
  initialPrice?: number;
  selectedCurrency?: string;
}

export const MortgageCalculator: React.FC<MortgageCalculatorProps> = ({
  initialPrice = 15000000,
  selectedCurrency = 'USD',
}) => {
  const [propertyPrice, setPropertyPrice] = useState<number>(initialPrice);
  const [downPaymentPercent, setDownPaymentPercent] = useState<number>(20);
  const [interestRate, setInterestRate] = useState<number>(6.5);
  const [loanTermYears, setLoanTermYears] = useState<number>(30);
  const [propertyTaxRate, setPropertyTaxRate] = useState<number>(1.1);

  // Calculations
  const downPaymentAmount = (propertyPrice * downPaymentPercent) / 100;
  const loanAmount = Math.max(0, propertyPrice - downPaymentAmount);
  
  const monthlyInterestRate = interestRate / 100 / 12;
  const numberOfPayments = loanTermYears * 12;

  let monthlyPrincipalInterest = 0;
  if (monthlyInterestRate > 0 && numberOfPayments > 0) {
    monthlyPrincipalInterest =
      (loanAmount * (monthlyInterestRate * Math.pow(1 + monthlyInterestRate, numberOfPayments))) /
      (Math.pow(1 + monthlyInterestRate, numberOfPayments) - 1);
  }

  const monthlyPropertyTax = (propertyPrice * (propertyTaxRate / 100)) / 12;
  const monthlyInsurance = (propertyPrice * 0.0035) / 12; // 0.35% annual insurance estimate

  const totalMonthlyPayment = monthlyPrincipalInterest + monthlyPropertyTax + monthlyInsurance;

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 sm:p-8 shadow-2xl text-white space-y-8">
      
      {/* Header */}
      <div className="flex items-center gap-3 border-b border-slate-800 pb-4">
        <div className="w-10 h-10 rounded-xl bg-amber-500/10 border border-amber-500/20 flex items-center justify-center text-amber-400">
          <Calculator className="w-5 h-5" />
        </div>
        <div>
          <h2 className="text-xl font-serif font-bold text-white">
            International Mortgage & Investment Estimator
          </h2>
          <p className="text-xs text-slate-400">
            Calculate projected monthly debt service, down payments, and global property tax allocations.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* Controls Column */}
        <div className="lg:col-span-7 space-y-6">
          
          {/* Property Price */}
          <div className="space-y-2">
            <div className="flex justify-between text-xs font-semibold">
              <span className="text-slate-300">Property Purchase Price</span>
              <span className="text-amber-400 font-mono text-sm">{formatCurrency(propertyPrice, selectedCurrency)}</span>
            </div>
            <input
              type="range"
              min="500000"
              max="50000000"
              step="500000"
              value={propertyPrice}
              onChange={(e) => setPropertyPrice(Number(e.target.value))}
              className="w-full accent-amber-500 cursor-pointer"
            />
          </div>

          {/* Down Payment */}
          <div className="space-y-2">
            <div className="flex justify-between text-xs font-semibold">
              <span className="text-slate-300">Down Payment ({downPaymentPercent}%)</span>
              <span className="text-amber-400 font-mono text-sm">{formatCurrency(downPaymentAmount, selectedCurrency)}</span>
            </div>
            <input
              type="range"
              min="5"
              max="50"
              step="5"
              value={downPaymentPercent}
              onChange={(e) => setDownPaymentPercent(Number(e.target.value))}
              className="w-full accent-amber-500 cursor-pointer"
            />
          </div>

          {/* Interest Rate & Term */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            
            <div className="space-y-2">
              <label className="text-xs font-semibold text-slate-300 flex items-center justify-between">
                <span>Interest Rate (%)</span>
                <span className="text-amber-400 font-mono">{interestRate}%</span>
              </label>
              <input
                type="number"
                step="0.1"
                min="1"
                max="15"
                value={interestRate}
                onChange={(e) => setInterestRate(Number(e.target.value))}
                className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-xs text-white font-mono focus:outline-none focus:border-amber-500"
              />
            </div>

            <div className="space-y-2">
              <label className="text-xs font-semibold text-slate-300">
                Loan Term (Years)
              </label>
              <div className="flex gap-2">
                {[15, 20, 30].map((term) => (
                  <button
                    key={term}
                    onClick={() => setLoanTermYears(term)}
                    className={`flex-1 py-2 rounded-xl text-xs font-bold border transition-colors ${
                      loanTermYears === term
                        ? 'bg-amber-500 text-slate-950 border-amber-400'
                        : 'bg-slate-950 text-slate-400 border-slate-800'
                    }`}
                  >
                    {term} Yrs
                  </button>
                ))}
              </div>
            </div>

          </div>

          {/* Property Tax Rate */}
          <div className="space-y-2">
            <div className="flex justify-between text-xs font-semibold">
              <span className="text-slate-300">Est. Annual Property Tax ({propertyTaxRate}%)</span>
              <span className="text-slate-400 font-mono">{formatCurrency((propertyPrice * propertyTaxRate) / 100, selectedCurrency)}/yr</span>
            </div>
            <input
              type="range"
              min="0.5"
              max="3.0"
              step="0.1"
              value={propertyTaxRate}
              onChange={(e) => setPropertyTaxRate(Number(e.target.value))}
              className="w-full accent-amber-500 cursor-pointer"
            />
          </div>

        </div>

        {/* Results Column */}
        <div className="lg:col-span-5 bg-slate-950 border border-slate-800 rounded-2xl p-6 space-y-6">
          <div>
            <span className="text-[11px] text-slate-400 uppercase tracking-widest font-semibold">
              Estimated Monthly Payment
            </span>
            <div className="text-3xl font-serif font-extrabold text-amber-400 mt-1 tracking-tight">
              {formatCurrency(totalMonthlyPayment, selectedCurrency)}
              <span className="text-xs text-slate-400 font-sans font-normal ml-1">/ month</span>
            </div>
          </div>

          {/* Payment Breakdown Bars */}
          <div className="space-y-3 pt-2">
            <div className="flex items-center justify-between text-xs">
              <span className="text-slate-400 flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-amber-500" />
                Principal & Interest
              </span>
              <span className="font-mono text-white">{formatCurrency(monthlyPrincipalInterest, selectedCurrency)}</span>
            </div>

            <div className="flex items-center justify-between text-xs">
              <span className="text-slate-400 flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-blue-500" />
                Property Taxes
              </span>
              <span className="font-mono text-white">{formatCurrency(monthlyPropertyTax, selectedCurrency)}</span>
            </div>

            <div className="flex items-center justify-between text-xs">
              <span className="text-slate-400 flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-500" />
                Homeowners Insurance
              </span>
              <span className="font-mono text-white">{formatCurrency(monthlyInsurance, selectedCurrency)}</span>
            </div>
          </div>

          <div className="pt-4 border-t border-slate-800 space-y-2 text-xs">
            <div className="flex justify-between text-slate-400">
              <span>Total Loan Amount:</span>
              <span className="font-mono text-white">{formatCurrency(loanAmount, selectedCurrency)}</span>
            </div>
            <div className="flex justify-between text-slate-400">
              <span>Down Payment Required:</span>
              <span className="font-mono text-amber-400 font-bold">{formatCurrency(downPaymentAmount, selectedCurrency)}</span>
            </div>
          </div>

          <div className="p-3 bg-amber-500/10 border border-amber-500/20 rounded-xl text-[11px] text-amber-300 flex items-start gap-2">
            <ShieldCheck className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
            <span>
              CENTURY 2l Global Financial Advisory offers bespoke international jumbo lending and private wealth advisory solutions for international cross-border acquisitions.
            </span>
          </div>

        </div>

      </div>

    </div>
  );
};
