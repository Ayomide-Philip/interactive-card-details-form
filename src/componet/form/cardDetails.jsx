import { useEffect, useState } from "react";

export default function CardDetails({ setCardDetails }) {
  const [month, setMonth] = useState(0);
  const [year, setYear] = useState(0);
  const [cvv, setCvv] = useState(0);
  const [monthError, setMonthError] = useState({ success: false, message: "" });

  useEffect(() => {
    setCardDetails((prev) => ({
      ...prev,
      expiringDate: {
        month,
        year,
      },
      cvv,
    }));
  }, [month, setCardDetails, year, cvv]);

  return (
    <div className="grid grid-cols-2 gap-4">
      <div className="flex flex-col gap-3">
        <label htmlFor="date" className="font-semibold uppercase text-sm">
          Exp. Date (MM/YY)
        </label>
        <div className="flex gap-3">
          <input
            type="number"
            className="border-1 rounded-xl p-2 px-3 w-full border-[hsl(270,3%,87%)] tracking-widest"
            placeholder="MM"
            onChange={(e) => {
              setMonth(e.target.value);
            }}
          />
          <input
            type="number"
            className="border-1 rounded-xl p-2 px-3 w-full border-[hsl(270,3%,87%)] tracking-widest"
            placeholder="YY"
            onChange={(e) => {
              setYear(e.target.value);
            }}
          />
        </div>
      </div>
      <div className="flex flex-col gap-3">
        <label htmlFor="date" className="font-semibold uppercase text-sm">
          CVV
        </label>
        <div className="flex">
          <input
            type="number"
            className="border-1 rounded-xl p-2 px-3 w-full border-[hsl(270,3%,87%)] tracking-widest"
            placeholder="e.g 123"
            onChange={(e) => {
              setCvv(e.target.value);
            }}
          />
        </div>
      </div>
    </div>
  );
}
