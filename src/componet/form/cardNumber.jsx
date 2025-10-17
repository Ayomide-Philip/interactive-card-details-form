import { useEffect, useState } from "react";

export default function CardNumber({ setCardDetails, error }) {
  const [userNumber, setNumber] = useState(0);

  useEffect(() => {
    setCardDetails((prev) => ({ ...prev, number: userNumber }));
  }, [setCardDetails, userNumber]);

  return (
    <div className="flex flex-col gap-2">
      <label htmlFor="number" className="font-semibold uppercase text-sm">
        Card Number
      </label>
      <input
        type="text"
        name="number"
        id="number"
        placeholder="e.g 1234567891230000"
        className={`input`}
        onChange={(e) => {
          setNumber(e.target.value);
        }}
      />
      {error.type == "number" && (
        <div className="text-[hsl(0,100%,66%)] font-bold text-sm">
          {error.message}
        </div>
      )}
    </div>
  );
}
