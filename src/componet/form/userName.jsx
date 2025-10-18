import { useEffect, useState } from "react";

export default function CardName({ setCardDetails, error }) {
  const [name, setName] = useState("");

  useEffect(() => {
    setCardDetails((prev) => ({
      ...prev,
      name,
    }));
  }, [name, setCardDetails]);
  return (
    <div className="flex flex-col gap-2">
      <label htmlFor="name" className="font-semibold uppercase text-sm">
        Cardholder Name
      </label>
      <input
        type="text"
        name="name"
        id="name"
        placeholder="e.g Jane Appleseed"
        className={`border-2 rounded-xl p-2 px-3 w-full ${
          error.type === "name"
            ? "border-[hsl(0,100%,66%)]"
            : "border-[hsl(270,3%,87%)] focus:ring-[hsl(249,99%,64%)] focus:ring-2"
        } tracking-widest font-semibold focus:outline-none `}
        onChange={(e) => {
          setName(e.target.value);
        }}
      />
      {error.type == "name" && (
        <div className="text-[hsl(0,100%,66%)] font-bold text-sm">
          {error.message}
        </div>
      )}
    </div>
  );
}
