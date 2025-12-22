import styles from "./Gallery.module.scss";
import Card from "../Card";

export default function Gallery({data}) {
  const logementsData = data.map((item) => ({
    id: item.id,
    title: item.title,
    cover: item.cover,
  }));

  return (
    <section className={styles.gallery}>
      {logementsData.map((item) => (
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
