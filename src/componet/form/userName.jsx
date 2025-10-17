import { useEffect, useState } from "react";

export default function CardName({ setCardDetails }) {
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
        className="input"
        onChange={(e) => {
          setName(e.target.value);
        }}
      />
    </div>
  );
}
