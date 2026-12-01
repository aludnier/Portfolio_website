import LandingPage from './landingPage/LandingPage'
import { Routes, Route, BrowserRouter } from 'react-router'
import { projects } from './landingPage/tabulations/projects/project.config'
import ProjectTemplate from './landingPage/tabulations/projects/ProjectTemplate'
import "./landingPage/Landing.css"

function ProjectsRoutes() {
  return (
      <Routes>
        {projects.map((p) => {
          return <Route 
            path={`/${p.title}`}
            key={p.title}
            element={
              <ProjectTemplate
                title={p.title}
                description={p.description}
                skills={p.skills}
                img={p.img}
                links={p.links}
              />}
          />
        })}
      </Routes>
  )
}

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path='/' element={<LandingPage/>} />
        <Route path='/Project/*' element={<ProjectsRoutes/>}/>
      </Routes>
    </BrowserRouter>
  )
}

export default App
