export default function Item({ item, RemoveItem, Toggel }) {
  return (
    <>
      <li className="mb-3 flex items-center gap-2 flex-wrap ">
        <input
          className="w-10 h-5"
          type="checkbox"
          value={item.packed}
          name="packed"
          onChange={() => Toggel(item.id)}
        ></input>
        <span
          className={
            item.packed
              ? " line-through bg-sky-300/50 backdrop-blur-xl border border-white/20 rounded-2xl p-2"
              : " bg-sky-300/50  font-bold font-mono backdrop-blur-xl border border-white/20 rounded-2xl p-2 shadow-[2px_2px_5px_var(--color-sky-300)]"
          }
        >
          {item.quntity} : {item.description}
        </span>
        <button onClick={() => RemoveItem(item.id)}> ❌</button>
      </li>
    </>
  );
}