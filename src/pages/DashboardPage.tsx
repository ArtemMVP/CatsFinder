
import { useEffect, useState } from 'react'
import { useAuth } from '../context/auth.store'
import { listPets, removePet } from '../services/pets'
import PetCard from '../components/PetCard'
import { useNavigate } from 'react-router-dom'

export default function DashboardPage(){
  const { user, init } = useAuth()
  const [pets, setPets] = useState<any[]>([])
  const nav = useNavigate()

  useEffect(()=>{ init() }, [init])
  useEffect(()=>{
    if (user){
      const res = listPets({ userId: user.id, page:1, perPage:100 })
      setPets(res.items)
    }
  },[user])

  function onEdit(id:number){ nav(`/pets/${id}/edit`) }
  function onDelete(id:number){
    if (confirm('Удалить питомца?')){
      removePet(id)
      const res = listPets({ userId: user!.id, page:1, perPage:100 })
      setPets(res.items)
    }
  }

  if (!user) return null;

  return (
    <div className="grid" style={{gap:'1rem'}}>
      <div className="card">
        <h2>Личный кабинет</h2>
        <p className="muted">Пользователь: {user.name} • {user.email}</p>
        <button onClick={()=>nav('/pets/new')}>Добавить кота</button>
      </div>
      <div className="grid cols-3">
        {pets.map(p => <PetCard key={p.id} pet={p} onEdit={onEdit} onDelete={onDelete}/>)}
      </div>
    </div>
  )
}
