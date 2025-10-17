export default function CardNumber() {
  return (
    <div className="flex flex-col gap-2">
      <label htmlFor="name" className="font-semibold uppercase text-sm">
        Card Number
      </label>
      <input
        type="text"
        name="name"
        id="name"
        placeholder="e.g 1234567891230000"
        className="input"
      />
    </div>
  );
}
