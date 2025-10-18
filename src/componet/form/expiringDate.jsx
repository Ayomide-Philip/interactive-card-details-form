export default function ExpiringDate({ setMonth, setYear, error }) {
  return (
    <div className="flex flex-col gap-3">
      <label htmlFor="date" className="font-semibold uppercase text-sm">
        Exp. Date (MM/YY)
      </label>
      <div className="flex gap-3">
        <input
          type="number"
          className={`border-2 rounded-xl p-2 px-3 w-full ${
            error.type === "month"
              ? "border-[hsl(0,100%,66%)]"
              : "border-[hsl(270,3%,87%)] focus:ring-[hsl(249,99%,64%)] focus:ring-2"
          } tracking-widest font-semibold focus:outline-none `}
          placeholder="MM"
          name="date"
          id="date"
          onChange={(e) => {
            setMonth(e.target.value);
          }}
        />
        <input
          type="number"
          className={`border-2 rounded-xl p-2 px-3 w-full ${
            error.type === "year"
              ? "border-[hsl(0,100%,66%)]"
              : "border-[hsl(270,3%,87%)] focus:ring-[hsl(249,99%,64%)] focus:ring-2"
          } tracking-widest font-semibold focus:outline-none `}
          placeholder="YY"
          onChange={(e) => {
            setYear(e.target.value);
          }}
        />
      </div>
      {error.type == "month" && (
        <div className="text-[hsl(0,100%,66%)] font-bold text-sm">
          {error.message}
        </div>
      )}
      {error.type == "year" && (
        <div className="text-[hsl(0,100%,66%)] font-bold text-sm">
          {error.message}
        </div>
      )}
    </div>
  );
}
