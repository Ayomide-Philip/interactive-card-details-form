import { useEffect, useState } from "react";
import ExpiringDate from "./expiringDate";
import CvvDetails from "./cvv.jsx";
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
      <CvvDetails setCvv={setCvv} error={error} />
    </div>
  );
}
