// import styles from "./Home.module.scss";
import Banner from "../../components/Banner";
import Gallery from "../../components/Gallery";

export default function Home() {
  return (
    <>
      <Banner page="home" />
<<<<<<< HEAD
      <Gallery />
=======

      {loading && <Loader />}

      {error && (<p>{error}</p>)}

      {logements.length === 0 && (<p>Aucune annonce disponible.</p>)}

      {!loading && !error && (<Gallery data={logements} />)}
>>>>>>> 32aa5a0 (fix: adding missing keys to lists)
    </>
  );
}