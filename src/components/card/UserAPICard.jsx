
import styles from "./StyleCard.module.css";

export default function UserAPICard({ data, onDetail }) {
  console.log("User Data Card: ", data);

  return (
    <div className={styles.card}>
      <div className={styles.wrapImage}>
        <img className={styles.image} src={data.image} alt={data.firstName} />
      </div>
      
      <div className={styles.userName}>
        {data.firstName} {data.lastName}
      </div>
      
      <div className={styles.email}>{data.email}</div>
      
      <div className={styles.infoWrap}>
        <div className={styles.infoItem}>
          <strong>Gender:</strong> {data.gender}
        </div>
        <div className={styles.infoItem}>
          <strong>Age:</strong> {data.age}
        </div>
      </div>

      <div className={styles.infoWrap}>
        <div className={styles.company}>
          <strong>Company:</strong> {data.company?.name}
        </div>
      </div>

      <button 
        onClick={() => onDetail(data)} 
        className={styles.btn}
      >
        View Profile
      </button>
    </div>
  );
}