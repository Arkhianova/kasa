import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import styles from './Annonce.module.scss';
import Loader from '../../components/Loader'
import Carrousel from "../../components/Carrousel";
import Panel from "../../components/Panel";
import Api from "../../api/api"


export default function Annonce() {

  const params = useParams();
  const id = params.id;
  const navigate = useNavigate();

  const [annonce, setAnnonce] = useState({});
  const [error, setError] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      try {
        const data = await Api.getLogementById(id);
        if (!data) {
          navigate("/404", { replace: true });
          return;
        }
        setAnnonce(data);       // même si c'est un tableau vide
      } catch (err) {
        setError(err.message);
        navigate("/404", { replace: true });
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, [id, navigate]);

  const cData = annonce ? annonce.pictures : [];
  const pData = annonce
    ? {
      title: annonce.title,
      description: annonce.description,
      host: annonce.host,
      rating: annonce.rating,
      location: annonce.location,
      equipments: annonce.equipments,
      tags: annonce.tags
    }
    : {
      title: "",
      description: "",
      host: {},
      rating: "",
      location: "",
      equipments: [],
      tags: []
    };


  return (
    <article className={styles.annonce}>
      {loading && <Loader />}
      {error && <p>{error}</p>}
      {!loading && !error && (
        <>
          <Carrousel data={cData} />
          <Panel data={pData} />
        </>
      )}
    </article>
  );
}