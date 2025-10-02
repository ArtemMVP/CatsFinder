
import { useEffect, useState } from 'react'
import { useAuth } from '../context/auth.store'
import { useLocation, useNavigate, Link } from 'react-router-dom'

export default function LoginPage(){
  const { signIn, error, isLoading, user, init } = useAuth()
  const [email, setEmail] = useState('user@mail.com')
  const [password, setPassword] = useState('123456')
  const nav = useNavigate()
  const loc = useLocation() as any

  useEffect(()=>{ init() }, [init])
  useEffect(()=>{ if (user){ nav(loc.state?.from || '/', { replace:true }) } },[user, nav, loc.state])

  function onSubmit(e: React.FormEvent){ e.preventDefault(); signIn(email, password) }

  return (
    <div className="card" style={{maxWidth:480, margin:'0 auto'}}>
      <h2>Вход</h2>
      <form onSubmit={onSubmit} className="grid" style={{gap:'.75rem'}}>
        <div><label>Email</label><input type="email" value={email} onChange={e=>setEmail(e.target.value)} required/></div>
        <div><label>Пароль</label><input type="password" value={password} onChange={e=>setPassword(e.target.value)} required/></div>
        {error && <p className="error">{error}</p>}
        <button disabled={isLoading}>{isLoading?'Входим...':'Войти'}</button>
      </form>
      <p className="muted" style={{marginTop:'.75rem'}}>Нет аккаунта? <Link to="/register">Зарегистрируйтесь</Link></p>
    </div>
  )
}
