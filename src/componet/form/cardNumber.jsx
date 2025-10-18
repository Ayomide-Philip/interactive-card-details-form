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
        className={`border-2 rounded-xl p-2 px-3 w-full ${
          error.type === "number"
            ? "border-[hsl(0,100%,66%)]"
            : "border-[hsl(270,3%,87%)] focus:ring-[hsl(249,99%,64%)] focus:ring-2"
        } tracking-widest font-semibold focus:outline-none `}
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
