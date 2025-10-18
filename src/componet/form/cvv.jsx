export default function CvvDetails({ setCvv, error }) {
  return (
    <div className="flex flex-col gap-3">
      <label htmlFor="cvv" className="font-semibold uppercase text-sm">
        CVV
      </label>
      <div className="flex">
        <input
          type="number"
          name="cvv"
          id="cvv"
          className={`border-2 rounded-xl p-2 px-3 w-full ${
            error.type === "cvv"
              ? "border-[hsl(0,100%,66%)]"
              : "border-[hsl(270,3%,87%)] focus:ring-[hsl(249,99%,64%)] focus:ring-2"
          } tracking-widest font-semibold focus:outline-none `}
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
  );
}
