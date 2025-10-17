import { useEffect, useState } from "react";
import ExpiringDate from "./expiringDate";

export default function CardDetails({ setCardDetails, error }) {
  const [month, setMonth] = useState(0);
  const [year, setYear] = useState(0);
  const [cvv, setCvv] = useState(0);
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
      <ExpiringDate setMonth={setMonth} setYear={setYear} error={error} />
      <div className="flex flex-col gap-3">
        <label htmlFor="cvv" className="font-semibold uppercase text-sm">
          CVV
        </label>
        <div className="flex">
          <input
            type="number"
            name="cvv"
            id="cvv"
            className="border-1 rounded-xl p-2 px-3 w-full border-[hsl(270,3%,87%)] tracking-widest"
            placeholder="e.g 123"
            onChange={(e) => {
              setCvv(e.target.value);
            }}
          />
        </div>
        {error.type == "cvv" && (
          <div className="text-[hsl(0,100%,66%)] font-bold text-sm">
            {error.message}
          </div>
        )}
      </div>
    </div>
  );
}
