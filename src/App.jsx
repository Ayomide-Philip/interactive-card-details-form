import CardImage from "./componet/cardImage";

export default function App() {
  return (
    <div className="flex flex-col md:flex-row md:h-[100vh]">
      <CardImage />
      <div className="w-full">
        <h1>Hello World</h1>
      </div>
    </div>
  );
}
