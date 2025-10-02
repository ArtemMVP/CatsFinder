
import { useEffect, useState } from 'react'
import { createPet, getPet, updatePet, CAT_BREEDS } from '../services/pets'
import { useAuth } from '../context/auth.store'
import { useNavigate, useParams } from 'react-router-dom'

type Form = {
  name: string; breed: string; photo: string; description: string; contacts: string; dateLost: string;
}

export default function PetFormPage(){
  const params = useParams() as any
  const isEdit = !!params.id
  const { user } = useAuth()
  const nav = useNavigate()
  const [preview, setPreview] = useState<string>('')

  const [form, setForm] = useState<Form>({
    name:'', breed:'', photo:'', description:'', contacts:'', dateLost: new Date().toISOString().slice(0,10)
  })

  useEffect(()=>{
    if (isEdit){
      const pet = getPet(Number(params.id))
      if (pet){
        setForm({ name: pet.name, breed: pet.breed || '', photo: pet.photo || '', description: pet.description || '', contacts: pet.contacts, dateLost: pet.dateLost })
        setPreview(pet.photo || '')
      }
    }
  },[isEdit, params.id])

  function handleChange(e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>){
    const { name, value, files } = e.target as any
    if (name === 'photo' && files && files[0]){
      const reader = new FileReader(); reader.onload = () => setPreview(reader.result as string); reader.readAsDataURL(files[0])
    } else { setForm(f => ({ ...f, [name]: value })); if (name === 'photo') setPreview(value) }
  }

  function onSubmit(e: React.FormEvent){
    e.preventDefault()
    if (!form.name.trim()) return alert('Введите кличку')
    if (!form.contacts.trim()) return alert('Укажите контакты')
    const payload = {
      userId: user!.id, name: form.name.trim(), breed: form.breed.trim() || undefined, photo: preview || form.photo || '',
      description: form.description.trim() || undefined, contacts: form.contacts.trim(), dateLost: form.dateLost
    }
    if (isEdit){ updatePet(Number(params.id), payload as any); nav('/dashboard') }
    else { createPet(payload as any); nav('/dashboard') }
  }

  return (
    <div className="card" style={{maxWidth:720, margin:'0 auto'}}>
      <h2>{isEdit ? 'Редактировать' : 'Добавить'} кота</h2>
      <form onSubmit={onSubmit} className="grid" style={{gap:'.75rem'}}>
        <div className="grid" style={{gap:'.75rem', gridTemplateColumns:'1fr 1fr'}}>
          <div><label>Кличка*</label><input name="name" value={form.name} onChange={handleChange} required/></div>
          <div>
            <label>Порода</label>
            <select name="breed" value={form.breed} onChange={handleChange}>
              <option value="">Выберите</option>
              {CAT_BREEDS.map(t => <option key={t} value={t}>{t}</option>)}
            </select>
          </div>
          <div><label>Дата пропажи*</label><input type="date" name="dateLost" value={form.dateLost} onChange={handleChange} required/></div>
        </div>
        <div>
          <label>Фото (URL) или загрузка файла</label>
          <input name="photo" placeholder="https://..." value={form.photo} onChange={handleChange}/>
          <input type="file" accept="image/*" onChange={handleChange} />
          {preview && <div style={{marginTop:'.5rem'}}><img src={preview} alt="preview" style={{maxWidth:'100%', borderRadius:'12px', border:'1px solid var(--border)'}}/></div>}
        </div>
        <div><label>Описание</label><textarea name="description" rows={4} value={form.description} onChange={handleChange}/></div>
        <div><label>Контакты*</label><input name="contacts" value={form.contacts} onChange={handleChange} required/></div>
        <button>{isEdit ? 'Сохранить изменения' : 'Добавить'}</button>
      </form>
    </div>
  )
}
