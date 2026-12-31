import React from "react";
import "./styles.css";
import { useCart } from "react-use-cart";

export default function Product({ item, id, image, name, price }) {
  const { addItem } = useCart();
  console.log(item);
  return (
    <div className="item ">
      <img className="image" src={image} alt={name} />
      <div className="item-head">
        <p className="item-name">{name}</p>
      </div>
      <div className>
        <span className="item-price">
          {new Intl.NumberFormat("en-IN", {
            style: "currency",
            currency: "INR",
          }).format(price)}
        </span>
        <button onClick={() => addItem({ id, name, price })}>Add +</button>
      </div>
    </div>
  );
}
