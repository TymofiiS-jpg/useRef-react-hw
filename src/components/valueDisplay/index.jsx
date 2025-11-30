import React from "react";
import { useRef, useEffect } from "react";
import styles from "./styles.module.css";

function ValueDisplay({ value }) {
  const prevValue = useRef("");

  useEffect(() => {
    prevValue.current = value;
  }, [value]);

  return (
    <div className={styles.display}>
      <p>
        <strong>Current value:</strong> {value}
      </p>
      <p>
        <strong>Previous value:</strong> {prevValue.current}
      </p>
    </div>
  );
}
export default ValueDisplay;
