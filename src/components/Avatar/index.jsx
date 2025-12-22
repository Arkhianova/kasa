
import styles from "./Avatar.module.scss";

export default function Avatar({host}) {
  const { name, picture } = host;

  return (
    <div className={styles.avatar}>
      <h3 className={styles.authorTitle}>  {name.split(" ")[0]}<br />
  {name.split(" ").slice(1).join(" ")}</h3>
      <img src={ picture } className={styles.authorLogo} alt="Avatar de l'auteur" />
    </div>
  );
}