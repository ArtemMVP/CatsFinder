
import { Outlet } from 'react-router-dom'
import Navbar from './Navbar'
export default function Layout(){
  return (
    <div>
      <Navbar/>
      <main className="container" style={{paddingTop:'1.25rem'}}>
        <Outlet/>
      </main>
    </div>
  )
}
