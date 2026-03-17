export default function Footer({ items }) {
  if (!items.length) {
    return (
      <div className="w-full flex-wrap flex justify-center items-center mt-4 ">
        <div className="text-black bg-white/10 backdrop-blur-xl border border-white/20   rounded-3xl flex justify-center flex-wrap items-center h-auto">
          <span className="text-black font-mono h-auto flex justify-center flex-wrap items-center p-2 ">
            <span className="text-black font-bold  bg-white/10 backdrop-blur-xl border border-white/20 rounded-2xl shadow-[6px_6px_12px_black] ">
              Start adding some items to your packing list 🚀
            </span>
          </span>
        </div>
      </div>
    );
  }
  const Total = items.length;
  const ItemLabel = items.length === 1 ? "item" : "items";
  const Packed = items.filter((itm) => itm.packed).length;
  const Percentage = Total === 0 ? 0 : Math.round((Packed / Total) * 100);

  // console.log(Packed);
  return (
    <>
      <div className="w-full flex-wrap flex justify-center items-center mt-4 ">
        <div className="text-black bg-white/10 backdrop-blur-xl border border-white/20   rounded-3xl flex justify-center flex-wrap items-center h-auto">
          <span className="text-black font-mono h-auto flex justify-center flex-wrap items-center p-2  ">
            {Percentage === 100 ? (
              <span className="text-black font-bold bg-white/10 backdrop-blur-xl border border-white/20 rounded-2xl  shadow-[6px_6px_12px_black]">
                {Packed === 1
                  ? " 🎉 Your item is packed! Ready to go! ✈️"
                  : " 🎉 All items packed! Ready to go!✈️"}
              </span>
            ) : (
              <span className="bg-white/10 font-bold backdrop-blur-xl border border-white/20  rounded-2xl shadow-[6px_6px_12px_black] ">
                👜 You have {Total} {ItemLabel} on your list, and you already
                packed {Packed} ({Percentage}%)
              </span>
            )}
          </span>
        </div>
      </div>
    </>
  );
}