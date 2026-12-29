"use client";

import { useState } from "react";
import { boxes, site } from "../data/site";

const rupees = (n: number) => `₹${n.toLocaleString("en-IN")}`;

export function Order() {
  const [id, setId] = useState(boxes[1].id);
  const [count, setCount] = useState(1);
  const box = boxes.find((b) => b.id === id)!;
  const total = rupees(box.price * count);

  const body = `Hello,\n\nI would like to order ${count} x ${box.name} (${total} before delivery).\n\nName:\nDelivery address:\nPreferred week:\n`;
  const href = `mailto:${site.email}?subject=${encodeURIComponent("Mango order")}&body=${encodeURIComponent(body)}`;

  return (
    <div className="order">
      <fieldset>
        <legend>Box size</legend>
        {boxes.map((b) => (
          <label key={b.id} className="box">
            <input type="radio" name="box" checked={id === b.id} onChange={() => setId(b.id)} />
            <span>
              <strong>{b.name}</strong>
              <small>{b.note}</small>
              <b>{rupees(b.price)}</b>
            </span>
          </label>
        ))}
      </fieldset>
      <div className="total">
        <div className="count">
          <span id="count-label">Boxes</span>
          <button type="button" aria-label="One box fewer" disabled={count === 1} onClick={() => setCount(count - 1)}>−</button>
          <output aria-labelledby="count-label">{count}</output>
          <button type="button" aria-label="One box more" disabled={count === 20} onClick={() => setCount(count + 1)}>+</button>
        </div>
        <p className="sum" aria-live="polite">{total}</p>
        <p>Before delivery, which we confirm by address.</p>
        <a className="button" href={href}>Email this order</a>
      </div>
    </div>
  );
}
