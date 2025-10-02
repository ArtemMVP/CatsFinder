
import styles from './PetCard.module.css'
import type { Pet } from '../types'

type Props = { pet: Pet; onEdit?: (id:number)=>void; onDelete?: (id:number)=>void };

export default function PetCard({ pet, onEdit, onDelete }: Props){
  return (
    <div className={`card ${styles.card}`}>
      <div className={styles.imgWrap}>
        {pet.photo ? <img src={pet.photo} alt={pet.name}/> : <div className={styles.placeholder}>Нет фото</div>}
      </div>
      <div className={styles.body}>
        <div className={styles.titleRow}>
          <h3>{pet.name}</h3>
          <span className="tag">{pet.type}{pet.breed ? ` • ${pet.breed}` : ''}</span>
        </div>
        <p className="muted">{pet.description || 'Нет описания'}</p>
        <div className={styles.meta}>
          <span className="tag">Дата пропажи: {pet.dateLost}</span>
          <span className="tag">Контакты: {pet.contacts}</span>
        </div>
        {(onEdit || onDelete) && (
          <div className={styles.actions}>
            {onEdit && <button onClick={()=>onEdit!(pet.id)}>Редактировать</button>}
            {onDelete && <button onClick={()=>onDelete!(pet.id)} style={{background:'linear-gradient(135deg,#ef4444,#b91c1c)'}}>Удалить</button>}
          </div>
        )}
      </div>
    </div>
  )
}
