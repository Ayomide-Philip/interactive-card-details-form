export default function CardDetails() {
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
          />
          <input
            type="number"
            className="border-1 rounded-xl p-2 px-3 w-full border-[hsl(270,3%,87%)] tracking-widest"
            placeholder="YY"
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
            min={0}
            max={999}
          />
        </div>
      </div>
    </div>
);
}
