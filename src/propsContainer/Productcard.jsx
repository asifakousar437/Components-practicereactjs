import React from "react";

const Productcard = ({ title, price, image }) => {
  return (
    <div className="card">
      <img src={image} alt={title} />
      <h3>{title}</h3>
      <p>₹{price}</p>
      <button>Add to Cart</button>
    </div>
  );
};

export default Productcard;