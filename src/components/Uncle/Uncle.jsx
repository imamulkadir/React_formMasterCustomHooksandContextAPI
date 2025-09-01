import React from "react";
import Cousin from "../Cousin/Cousin";

const Uncle = ({ name }) => {
  return (
    <div>
      <h3>Uncle</h3>
      <section className="flex">
        <Cousin name={"John"}></Cousin>
        <Cousin name={"Doe"}></Cousin>
      </section>
    </div>
  );
};

export default Uncle;
