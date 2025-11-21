import styles from "./Gallery.module.scss";
import Card from "../Card";
import logementsData from "../../json_data/logements.json";

export default function Gallery() {
  const data = logementsData.map((item) => ({
    id: item.id,
    title: item.title,
    cover: item.cover,
  }));

  return (
    <section className={styles.gallery}>
      {data.map((item) => (
        <Card
          key={item.id}
          title={item.title}
          cover={item.cover}
          id={item.id}
        />
      ))}
    </section>
  );
}
