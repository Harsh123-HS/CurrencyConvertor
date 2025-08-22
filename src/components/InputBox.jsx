import React, { useId } from "react";

function InputBox({
  label,
  cLabel,
  amount,
  onAmountChange,
  onCurrencyChange,
  currencyOptions = [],
  selectCurrency = "",
  amountDisable = false,
}) {
  const amountInputId = useId();
  const currencySelectId = useId();

  return (
    <div className="flex flex-col sm:flex-row items-end gap-6 bg-white p-4 rounded-xl shadow-sm border border-gray-200">
      {/* Amount Input */}
      <div className="flex flex-col flex-1">
        <label
          htmlFor={amountInputId}
          className="text-gray-600 text-sm font-medium mb-1"
        >
          {label}
        </label>
        <input
          id={amountInputId}
          type="number"
          value={amount}
          placeholder="Enter amount"
          disabled={amountDisable}
          onChange={(e) =>
            onAmountChange && onAmountChange(Number(e.target.value))
          }
          className="w-full rounded-lg border border-gray-300 px-3 py-2 text-gray-700 
                     bg-gray-50 focus:outline-none focus:ring-2 focus:ring-indigo-500 
                     focus:border-indigo-500 transition"
        />
      </div>

      {/* Currency Selector */}
      <div className="flex flex-col w-40">
  <label
    htmlFor={currencySelectId}
    className="text-gray-600 text-sm font-medium mb-1"
  >
    {cLabel}
  </label>
  <select
    id={currencySelectId}
    value={selectCurrency}
    onChange={(e) => onCurrencyChange && onCurrencyChange(e.target.value)}
    className="w-full h-10 rounded-lg border border-gray-300 px-3 bg-gray-50 
               text-gray-700 text-sm cursor-pointer focus:outline-none 
               focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition"
  >
    {currencyOptions.map((currency) => (
      <option
        key={currency}
        value={currency}
        className="text-gray-700 text-sm" // ensures uniform font inside dropdown
      >
        {currency.toUpperCase()}
      </option>
    ))}
  </select>
</div>

    </div>
  );
}

export default InputBox;
