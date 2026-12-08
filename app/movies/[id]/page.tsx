import React from "react";
import OneMovie from "../../../Component/movie/one";

const MO = async ({ params }) => {
  const { id } = await params;
//   console.log(id)
  return <OneMovie id={id} />;
};

export default MO;