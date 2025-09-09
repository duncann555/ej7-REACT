import React from "react";
import { Image } from "react-bootstrap";

const EmpleadoAvatar = ({ pic, fullName }) => {
  return (
    <Image
      src={`${import.meta.env.BASE_URL}src/assets/${pic}`}
      roundedCircle
      alt={fullName}
      width="70"
      height="70"
    />
  );
};

export default EmpleadoAvatar;
