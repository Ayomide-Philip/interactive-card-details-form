import { useEffect, useState } from "react";

export default function CardNumber({ setCardDetails }) {
  const [userNumber, setNumber] = useState(0);
  const [numberError, setNumberError] = useState({
    success: false,
    message: "",
  });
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
        onBlur={() => {
          if (userNumber == "") {
            setNumber(0);
            return setNumberError(() => ({
              success: true,
              message: "Can't be blank",
            }));
          }
          if (!Number(userNumber)) {
            return setNumberError(() => ({
              success: true,
              message: "Wrong Format, numbers only",
            }));
          }
          return setNumberError(() => ({
            success: false,
            message: "",
          }));
        }}
      />
      {numberError.success && (
        <div className="text-[hsl(0,100%,66%)] font-bold text-sm">
          {numberError.message}
        </div>
      )}
    </div>
  );
}
