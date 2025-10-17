import CardDetails from "./cardDetails";
import CardNumber from "./cardNumber";
import CardName from "./userName";

export default function Form({ setCardDetails }) {
  function handleSubmit(e) {
    e.preventDefault();
  }
  return (
    <div className="w-full flex items-center mt-20 md:mt-0 p-5">
      <form className="flex flex-col gap-3 w-md" onSubmit={handleSubmit}>
        <CardName setCardDetails={setCardDetails} />
        <CardNumber setCardDetails={setCardDetails} />
        <CardDetails setCardDetails={setCardDetails} />
        <button
          type="submit"
          className="bg-[hsl(278,68%,11%)] p-3 rounded-xl text-white cursor-pointer"
        >
          Confirm
        </button>
      </form>
    </div>
  );
}
