import { Link, Outlet } from 'react-router-dom'

const Projects = () => {
  return (
    <div className='bg-slate-600 text-white font-bold flex flex-col gap-10 h-screen'>
      <nav className=' flex gap-5 underline justify-center items-center text-xl py-10'>
        <Link to='/projects/projectone' >Project One</Link>
        <Link to='/projects/projecttwo'>Project Two</Link>
      </nav>
      <Outlet />
    </div>
  )
}

export default Projects
