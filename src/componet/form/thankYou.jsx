export default function ThankYouMessage() {
  return (
    <div className="flex flex-col gap-3 w-full">
      <div className="flex flex-col items-center">
        <img src="/images/icon-complete.svg" alt="" className="h-15 w-15" />
        <h1 className="text-3xl text-[hsl(278,68%,11%)] font-[600]">
          Thank You
        </h1>
        <p className="font-light">We have added your card details</p>
      </div>
      <button
        type="button"
        className="bg-[hsl(278,68%,11%)] p-3 rounded-xl  text-white cursor-pointer"
      >
        Continue
      </button>
    </div>
  );
}
