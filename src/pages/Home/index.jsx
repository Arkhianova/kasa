// import styles from "./Home.module.scss";
import { useEffect, useState } from "react";
import Banner from "../../components/Banner";
import Gallery from "../../components/Gallery";
import Loader from '../../components/Loader'
import Api from "../../api/api"


export default function Home() {

  const [logements, setLogements] = useState([]);
  const [error, setError] = useState(false);
  const [loading, setLoading] = useState(true);


  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      try {
        const data = await Api.getLogements();
        setLogements(data);       // même si c'est un tableau vide
      } catch (err) {
        setError(err.message);    // vraie erreur remontée depuis l'API
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);


  return (
  <>
    <Banner page="home" />

    {loading && <Loader />}

    {error && (<p>{error + " yoooooo"}</p>)}
    
    {logements.length === 0 && (<p>Aucune annonce disponible.</p>)}

    {!loading && !error && (<Gallery data={logements} />)}
  </>
  );
}