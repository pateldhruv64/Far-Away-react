const Initial = [
  { id: 1, description: "Passports", quntity: 2, packed: false },
  { id: 3, description: "Shirt", quntity: 2, packed: false },
  { id: 2, description: "T-shirt", quntity: 5, packed: false },
];

import { useState } from "react";

import Header from "./header";

import Form from "./form";

import List from "./list";

import Footer from "./footer";

export default function Noob() {
  const [items, setItems] = useState(Initial, []);

  function Additems(item) {
    setItems((items) => [...items, item]);
  }

  function RemoveItem(id) {
    setItems((items) => items.filter((item) => item.id !== id));
  }

  function Toggel(id) {
    setItems((items) =>
      items.map((item) =>
        item.id === id ? { ...item, packed: !item.packed } : item
      )
    );
  }

  function Del() {
    if (items.length === 0) return;

    const confirmDelete = window.confirm(
      "Are you sure you want to delete all items?"
    );
    if (confirmDelete) {
      setItems([]);
    }
  }

  return (
    <>
      <Header />
      <Form onadditems={Additems} />
      <List items={items} RemoveItem={RemoveItem} Toggel={Toggel} Del={Del} />
      <Footer items={items} />
    </>
  );
}
