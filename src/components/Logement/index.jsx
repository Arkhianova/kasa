import { useParams } from "react-router-dom";
import styles from "./Logement.module.scss";
import Carrousel from '../Carrousel'
import Panel from '../Panel'

export default function Logement() {

  return (
    <article className={styles.logement}>
      <Carrousel />
      <Panel />
    </article>
  );
}