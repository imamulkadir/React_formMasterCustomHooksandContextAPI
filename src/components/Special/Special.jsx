import React, { useContext } from "react";
import { AssetContext } from "../Grandpa/Grandpa";

const Special = () => {
  const gift = useContext(AssetContext);
  return (
    <div>
      <h3>Special</h3>
      <p>Receieved: {gift}</p>
    </div>
  );
};

export default Special;
