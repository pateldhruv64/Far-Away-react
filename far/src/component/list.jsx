import { useState } from "react";

import Item from "./item";

export default function List({ items, RemoveItem, Toggel, Del }) {
  //  console.log(Del);

  const [show, setShow] = useState("input");

  let Showitems;
  if (show === "input") Showitems = items;
  if (show === "description")
    Showitems = items
      .slice()
      .sort((a, b) => a.description.localeCompare(b.description));
  if (show === "packed")
    Showitems = items
      .slice()
      .sort((a, b) => Number(a.packed) - Number(b.packed));

  return (
    <>
      <div className="w-full flex-wrap flex justify-center items-center mt-5 relative  ">
        <div className="w-4xl p-3 flex-wrap text-black  h-110 rounded-3xl  bg-white/10 backdrop-blur-xl border border-white/20 flex justify-center items-center overflow-y-scroll scroll-smooth  overscroll-auto scrollbar-hidden   ">
          <ul className="flex gap-10 flex-wrap  h-auto  justify-center items-center   ">
            {Showitems.map((item) => (
              <Item
                key={item.id}
                RemoveItem={RemoveItem}
                Toggel={Toggel}
                item={item}
              />
            ))}
          </ul>
        </div>

        <div className="flex gap-5 justify-center items-center mt-5 fixed bottom-1 right-1">
          <select
            className="active:scale-95 text-black font-bold p-1 bg-white/1 backdrop-blur-xl border border-white/20 rounded-2xl shadow-[6px_6px_12px_black] hover:bg-white/30 transition duration-300 h-7 flex justify-center items-center  "
            value={show}
            name="show"
            onChange={(e) => setShow(e.target.value)}
          >
            <option value="input" name="input">
              INPUT ORDER ITEMS
            </option>
            <option value="description" name="description">
              DESCRIPTION
            </option>
            <option value="packed" name="packed">
              PACKED
            </option>
          </select>
          <button
            onClick={Del}
            className=" active:scale-95 text-black font-bold p-1 bg-white/1 backdrop-blur-xl border border-white/20 rounded-2xl shadow-[6px_6px_12px_black] hover:bg-white/30 transition duration-300 h-7 flex justify-center items-center "
          >
            Clear List
          </button>
        </div>
      </div>
    </>
  );
}
