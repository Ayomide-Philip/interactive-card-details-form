import CardImage from "./componet/cardImage";
import Form from "./componet/form/form";

export default function App() {
  return (
    <div className="flex flex-col md:flex-row md:h-[100vh]">
      <CardImage />
      <Form />
    </div>
  );
}
