import { useState } from 'react';
import arrowLeft from "../../assets/left_arrow.png";
import arrowRight from "../../assets/right_arrow.png";
import styles from "./Carrousel.module.scss";

export default function Carrousel({ data }) {

  const [current, setCurrent] = useState(0);
  const total = data.length;

  const goLeft = () => {
    setCurrent((prev) => (prev === 0 ? total - 1 : prev - 1));
  };

  const goRight = () => {
    setCurrent((prev) => (prev === total - 1 ? 0 : prev + 1));
  };


  return (
    <section className={styles.carrousel}>
      <img
        src={data[current]}
        alt="diapo"
        className={styles.image}
      />

      {total > 1 && (
        <>
          <img
            src={arrowLeft}
            alt="flèche gauche"
            className={`${styles.arrow} ${styles.left}`}
            onClick={goLeft}
          />

          <img
            src={arrowRight}
            alt="flèche droite"
            className={`${styles.arrow} ${styles.right}`}
            onClick={goRight}
          />

          <div className={styles.counter}>
            {current + 1} / {total}
          </div>
        </>
      )}
    </section>
  );
}