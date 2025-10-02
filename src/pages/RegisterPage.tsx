
import { useEffect, useState } from 'react'
import { useAuth } from '../context/auth.store'
import { useNavigate } from 'react-router-dom'

export default function RegisterPage(){
  const { signUp, error, isLoading, user, init } = useAuth()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [password2, setPassword2] = useState('')
  const [name, setName] = useState('')
  const nav = useNavigate()

  useEffect(()=>{ init() }, [init])
  useEffect(()=>{ if (user) nav('/dashboard', { replace: true }) },[user, nav])

  function onSubmit(e: React.FormEvent){
    e.preventDefault()
    if (!/^[^@]+@[^@]+\.[^@]+$/.test(email)) return alert('Некорректный email')
    if (password.length < 6) return alert('Пароль минимум 6 символов')
    if (password !== password2) return alert('Пароли не совпадают')
    if (!name.trim()) return alert('Введите имя')
    signUp({ email, password, name })
  }

  return (
    <div className="card" style={{maxWidth:520, margin:'0 auto'}}>
      <h2>Регистрация</h2>
      <form onSubmit={onSubmit} className="grid" style={{gap:'.75rem'}}>
        <div><label>Email</label><input type="email" value={email} onChange={e=>setEmail(e.target.value)} required/></div>
        <div><label>Пароль</label><input type="password" value={password} onChange={e=>setPassword(e.target.value)} required/></div>
        <div><label>Повторите пароль</label><input type="password" value={password2} onChange={e=>setPassword2(e.target.value)} required/></div>
        <div><label>Имя пользователя</label><input value={name} onChange={e=>setName(e.target.value)} required/></div>
        {error && <p className="error">{error}</p>}
        <button disabled={isLoading}>{isLoading?'Создаём...':'Зарегистрироваться'}</button>
      </form>
    </div>
  )
}
