import React from "react";
import styles from "./Tag.module.scss";

export default function Tag({tag}) {
  return (
    <li className={styles.tag}>
      {tag}
    </li>
  );
}
