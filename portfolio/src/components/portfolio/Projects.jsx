import React from "react";
export const photo = (n) =>
  "/media/" + n + (n.endsWith(".png") ? "" : ["car", "fpga", "bell"].includes(n) ? ".svg" : ".jpg");
export default function Projects({ data: p }) {
  return (
    <a className="card" href={p.link}>
      <img src={photo(p.image)} alt="" />
      <div>
        <small>{p.category}</small>
        <h3>{p.title}</h3>
        <p>{p.description}</p>
        <strong>View case study →</strong>
      </div>
    </a>
  );
}
