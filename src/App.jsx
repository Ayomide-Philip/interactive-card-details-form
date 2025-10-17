import { useState } from "react";
import CardImage from "./componet/cardImage";
import Form from "./componet/form/form";

export default function App() {
  const [cardDetails, setCardDetails] = useState({});
  return (
    <div className="flex flex-col md:flex-row md:h-[100vh]">
      <CardImage cardDetails={cardDetails} />
      <Form cardDetails={cardDetails} setCardDetails={setCardDetails} />
    </div>
  );
}
