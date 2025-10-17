export default function CardName() {
  return (
    <div className="flex flex-col gap-2">
      <label htmlFor="name" className="font-semibold uppercase text-sm">
        Cardholder Name
      </label>
      <input
        type="text"
        name="name"
        id="name"
        placeholder="e.g Jane Appleseed"
        className="input"
      />
    </div>
  );
}
