import React from "react";
import Cousin from "../Cousin/Cousin";

const Aunty = ({ name }) => {
  return (
    <div>
      <h3>Aunty</h3>
      <section className="flex">
        <Cousin name={"Emily"}></Cousin>
        <Cousin name={"Clark"}></Cousin>
      </section>
    </div>
  );
};

export default Aunty;
