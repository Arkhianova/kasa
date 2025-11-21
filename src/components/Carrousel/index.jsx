import { useParams } from "react-router-dom";
import styles from "./Carrousel.module.scss";

export default function Carrousel() {
  const { id } = useParams();

  return (
    <div className={styles.carrousel}>
      <p>yo: {id} </p>
    </div>
  );
}