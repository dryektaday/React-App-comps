import React from "react";
import classNames from "classnames";

const Panel = ({ children, className, ...rest }) => {
  return (
    <div
      className={classNames(
        "bg-white border rounded-lg shadow-md p-6 w-full",
        className
      )}
      {...rest}
    >
      {children}
    </div>
  );
};

export default Panel;
