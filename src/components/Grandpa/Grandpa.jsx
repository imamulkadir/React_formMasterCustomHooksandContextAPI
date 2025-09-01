import React, { createContext } from "react";
import Dad from "../Dad/Dad";
import Uncle from "../Uncle/Uncle";
import Aunty from "../Aunty/Aunty";
import "./Grandpa.css";

export const AssetContext = createContext("Gold");

const Grandpa = () => {
  return (
    <div className="grandpa ">
      <h2>Grandpa</h2>
      <AssetContext.Provider value="Diamond">
        <section className="flex">
          <Dad></Dad>
          <Uncle></Uncle>
          <Aunty></Aunty>
        </section>
      </AssetContext.Provider>
      {/* <section className="flex">
        <Dad></Dad>
        <Uncle></Uncle>
        <Aunty></Aunty>
      </section> */}
    </div>
  );
};

export default Grandpa;
