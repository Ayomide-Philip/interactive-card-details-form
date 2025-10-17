export default function Form() {
  return (
    <div className="w-full flex items-center mt-20 md:mt-0">
      <form action="#" className="flex flex-col gap-3">
        <div className="flex flex-col gap-2">
          <label htmlFor="name" className="font-semibold uppercase text-sm">
            Cardholder Name
          </label>
          <input
            type="text"
            name="name"
            id="name"
            placeholder="e.g"
            className="border-1 rounded-xl p-2 px-3 w-[400px] border-[hsl(270,3%,87%)]"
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
            placeholder="e.g"
            className="border-1 rounded-xl p-2 px-3 w-[400px] border-[hsl(270,3%,87%)]"
          />
        </div>
      </form>
    </div>
  );
}
