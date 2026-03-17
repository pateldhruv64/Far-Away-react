 import { useState } from "react";
 
 export default function Form({ onadditems }) {
  const [description, setDescription] = useState("");
  const [quntity, setQuntity] = useState(1);

  function HandledSubmit(e) {
    e.preventDefault(); // Stops the form from submitting normally

    if (!description) return;

    const Newitem = { description, quntity, packed: false, id: Date.now() };
    // console.log(Newitem);

    onadditems(Newitem);

    setDescription("");
    setQuntity(1);
  }

  return (
    <>
      <div className="w-full flex-wrap flex justify-center items-center mt-6 ">
        <form
          className="flex-wrap flex justify-center items-center rounded-3xl  bg-white/20 backdrop-blur-xl border border-white/20  h-auto gap-2 p-3  hover:shadow-[10px_10px_12px_rgba(255,191,0,0.3)] transition duration-500"
          onSubmit={HandledSubmit}
        >
          <h3 className="p-2 text-black font-mono font-bold">
            What do you need for your 😍 trip?
          </h3>
          <select
            className="w-15 h-7 rounded-3xl  bg-amber-300 shadow-[6px_6px_12px_] "
            value={quntity}
            name="quantity"
            onChange={(e) => setQuntity(Number(e.target.value))}
          >
            {Array.from({ length: 20 }, (_, i) => i + 1).map((num) => (
              <option key={num} value={num}>
                {num}
              </option>
            ))}
          </select>
          <input
            type="text"
            placeholder="itme..."
            value={description}
            name="description"
            onChange={(e) => setDescription(e.target.value)}
            className="p-2  w-30 h-7 rounded-3xl bg-amber-300 shadow-[6px_6px_12px_black]"
          />
          <button className="bg-amber-300 text-black font-sans w-15 rounded-3xl h-7 shadow-[6px_6px_12px_]  active:scale-95">
            Add
          </button>
        </form>
      </div>
    </>
  );
}