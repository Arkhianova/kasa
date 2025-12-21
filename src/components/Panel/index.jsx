import Tag from "../Tag"
import CollapseGroup from "../CollapseGroup"
import Avatar from "../Avatar"
import Ratings from "../Ratings"
import styles from "./Panel.module.scss"


export default function Panel({data}) {
  const { title, location, tags, host, rating } = data;

  const collapseData = {
    description : data.description,
    equipments : data.equipments
  }

  return (
    <section className={styles.panel}>
      <div className={styles.subpanelsWrapper}>
        <div className={styles.panelOne}>
          <h2 className={styles.title}>{title}</h2>
          <h3 className={styles.location}>{location}</h3>
          <ul className={styles.tags}>
            {tags.map((t, idx) => (<Tag key={idx} tag={t} />))}
          </ul>
        </div>
        <div className={styles.panelTwo}>
          <Ratings rating={rating} />
          <Avatar host={host} />
        </div>
      </div>
      <CollapseGroup page="annonce" infos={collapseData} />
    </section>
  );
}