export default function ExpiringDate({
  setMonth,
  month,
  setMonthError,
  setYear,
  year,
  monthError,
}) {
  return (
    <div className="flex flex-col gap-3">
      <label htmlFor="date" className="font-semibold uppercase text-sm">
        Exp. Date (MM/YY)
      </label>
      <div className="flex gap-3">
        <input
          type="number"
          className="border-1 rounded-xl p-2 px-3 w-full border-[hsl(270,3%,87%)] tracking-widest"
          placeholder="MM"
          name="date"
          id="date"
          onChange={(e) => {
            setMonth(e.target.value);
          }}
          onBlur={() => {
            if (month == "") {
              return setMonthError(() => ({
                success: true,
                message: "Can't be blank",
              }));
            }
            if (month > 12) {
              return setMonthError(() => ({
                success: true,
                message: "Month cant Pass 12",
              }));
            }
            return setMonthError(() => ({
              success: false,
              message: "",
            }));
          }}
        />
        <input
          type="number"
          className="border-1 rounded-xl p-2 px-3 w-full border-[hsl(270,3%,87%)] tracking-widest"
          placeholder="YY"
          onChange={(e) => {
            setYear(e.target.value);
          }}
          onBlur={() => {
            if (year == "") {
              return setMonthError(() => ({
                success: true,
                message: "Can't be blank",
              }));
            }
            if (year > 99) {
              return setMonthError(() => ({
                success: true,
                message: "Year can't Pass 99",
              }));
            }
            return setMonthError(() => ({
              success: false,
              message: "",
            }));
          }}
        />
      </div>
      {monthError.success && (
        <div className="text-[hsl(0,100%,66%)] font-bold text-sm">
          {monthError.message}
        </div>
      )}
    </div>
  );
}
