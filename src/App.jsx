import { useState } from "react";
import CardImage from "./componet/cardImage";
import Form from "./componet/form/form";

export default function App() {
  const [cardDetails, setCardDetails] = useState({
    name: "",
    number: 0,
    expiringDate: {
      month: 0,
      year: 0,
    },
    cvv: 0,
  });
  return (
    <div className="flex flex-col md:flex-row md:h-[100vh]">
      <CardImage cardDetails={cardDetails} />
      <Form userCardDetails={cardDetails} setCardDetails={setCardDetails} />
    </div>
  );
}
