import styles from './Annonce.module.scss'
import { Outlet } from 'react-router-dom';

export default function Annonce() {
  return (
    <div className={styles.annonce}>
      <Outlet />
    </div>
  );
}