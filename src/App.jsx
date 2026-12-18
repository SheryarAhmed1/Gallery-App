import { Route, Routes } from 'react-router-dom'
import Navbar from './components/Navbar'
import About from './components/About'
import Projects from './components/Projects'
// import ProjectOne from './components/ProjectOne'
// import ProjectTwo from './components/ProjectTwo'
import Form from './components/Form'
import Card from './components/Card'
import Page from './components/Page'
import ProjectDetail from './components/ProjectDetail'

const App = () => {
  return (
    <div>
      <Navbar />
      <Routes>
        <Route path='/' element={<Form />} />
        <Route path='/card' element={<Card />} />
        <Route path='/about' element={<About />} />
        <Route path='/projects' element={<Projects />} >
          <Route path=':projectId' element={<ProjectDetail />} />
          {/* <Route path='projecttwo' element={<ProjectTwo />} /> */}
        </Route>
        <Route path='/form' element={<Form />} />
        <Route path='/logout' element={<Form />} />
        <Route path='*' element={<Page />} />
      </Routes>
    </div>
  )
}

export default App
