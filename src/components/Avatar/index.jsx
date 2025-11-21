import { useParams } from "react-router-dom";
import styles from "./Avatar.module.scss";

export default function Avatar() {
  const { id } = useParams();

  return (
    <div className={styles.avatar}>
      <h3 className={styles.authorTitle}></h3>
      <img src="" className={styles.authorLogo} alt="Avatar de l'auteur" />
    </div>
  );
}