import React from "react";
import { useCart } from "react-use-cart";
import "./styles.css";

const Logo = () => {
  const { items } = useCart();
  // console.log(items);
  return (
    <div className="logo">
      <div>
        <img src="./llogoo.png" alt="logo " />
        <span>
          <b> online shopping</b>

          {items}
        </span>
      </div>
      <p>
        <b>sell & buy</b>
      </p>
    </div>
  );
};

export default Logo;
