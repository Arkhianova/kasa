import Tag from "../Tag"
import CollapseGroup from "../CollapseGroup"
import Avatar from "../Avatar"
import Ratings from "../Ratings"
import styles from "./Panel.module.scss"



export default function Panel() {

  return (
    <section className={styles.panel}>
      <div>
        <div className={styles.panelOne}>
          <h2 className={styles.title}></h2>
          <h3 className={styles.location}></h3>
          <ul className={styles.tags}>
          </ul>
        </div>
        <div className={styles.panelTwo}>
          <Avatar />
          <Ratings />
        </div>
      </div>
      <CollapseGroup page="annonce" />
    </section>
  );
}