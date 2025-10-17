export default function Form() {
  return (
    <div className="w-full flex items-center mt-20 md:mt-0 p-5">
      <form action="#" className="flex flex-col gap-3 w-md">
        <div className="flex flex-col gap-2">
          <label htmlFor="name" className="font-semibold uppercase text-sm">
            Cardholder Name
          </label>
          <input
            type="text"
            name="name"
            id="name"
            placeholder="e.g Jane Appleseed"
            className="border-1 rounded-xl p-2 px-3 w-full border-[hsl(270,3%,87%)]"
          />
        </div>
        <div className="flex flex-col gap-2">
          <label htmlFor="name" className="font-semibold uppercase text-sm">
            Card Number
          </label>
          <input
            type="text"
            name="name"
            id="name"
            placeholder="e.g 1234567891230000"
            className="border-1 rounded-xl p-2 px-3 w-full border-[hsl(270,3%,87%)] tracking-widest"
          />
        </div>
        <div className="grid grid-cols-2 gap-4">
          <div className="flex flex-col">
            <label htmlFor="date" className="font-semibold uppercase text-sm">
              Exp. Date (MM/YY)
            </label>
            <div className="flex gap-3">
              <input
                type="number"
                className="border-1 rounded-xl p-2 px-3 w-full border-[hsl(270,3%,87%)] tracking-widest"
                min={1}
                max={12}
                placeholder="MM"
              />
              <input
                type="number"
                className="border-1 rounded-xl p-2 px-3 w-full border-[hsl(270,3%,87%)] tracking-widest"
                placeholder="YY"
                min={0}
              />
            </div>
          </div>
          <div className="flex flex-col">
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
      </form>
    </div>
  );
}
