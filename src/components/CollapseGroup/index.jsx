import styles from "./CollapseGroup.module.scss";
import Collapse from "../Collapse";
import jsonData from "../../json_data/valeurs.json";

export default function CollapseGroup() {
  const data = jsonData.map((item) => ({
    index: item.index,
    title: item.titre,
    description: item.description,
  }));

<<<<<<< HEAD
  return (
    <section className={styles.collapseGroup}>
      {data.map((item, index) => (
        <Collapse key={index} title={item.title} content={item.description} />
=======
export default function CollapseGroup({ page, infos }) {
  let data = [];

  if (page === "about") {
    data = valeurs;
    return (
    <section className={`${styles.collapseGroup} ${styles.about}`} data-page={page}>
      {data.map((item, idx) => (
        <Collapse key={idx} title={item.titre} content={item.description} />
>>>>>>> 32aa5a0 (fix: adding missing keys to lists)
      ))}
    </section>
  );
}
