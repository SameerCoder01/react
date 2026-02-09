import React from "react";

const Wrapper = ({ children }) => {
  return (
    <div style={styles.wrapper}>
      {children}
    </div>
  );
};

const styles = {
  wrapper: {
    maxWidth: "800px",
    margin: "0 auto",
    padding: "20px",
    textAlign: "center",
  },
};

export default Wrapper;
