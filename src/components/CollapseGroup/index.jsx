import styles from "./CollapseGroup.module.scss";
import Collapse from "../Collapse";
import valeurs from "../../assets/valeurs.json";


export default function CollapseGroup({ page, infos }) {

  let data = [];

  if (page === "about") {
    data = valeurs;
    return (
    <section className={`${styles.collapseGroup} ${styles.about}`} data-page={page}>
      {data.map((item, index) => (
        <Collapse key={index} title={item.titre} content={item.description} />
      ))}
    </section>
      );
  }

  if (page === "annonce") {

    data = infos;
    
    return (
    <section className={`${styles.collapseGroup} ${styles.annonce}`} data-page={page}>
        <Collapse title="Description" content={data.description} />
        <Collapse title="Equipements" content={data.equipments} />
    </section>
  );

   }
  

  
}
