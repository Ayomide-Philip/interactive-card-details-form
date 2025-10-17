import CardDetails from "./cardDetails";
import CardNumber from "./cardNumber";
import CardName from "./userName";

export default function Form({ useCardDetails, setCardDetails }) {
  return (
    <div className="w-full flex items-center mt-20 md:mt-0 p-5">
      <form action="#" className="flex flex-col gap-3 w-md">
        <CardName
          setCardDetails={setCardDetails}
          useCardDetails={useCardDetails}
        />
        <CardNumber />
        <CardDetails />
      </form>
    </div>
  );
}
