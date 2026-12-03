import LandingPage from './landingPage/LandingPage'
import { Routes, Route, BrowserRouter } from 'react-router'
import { projects } from './landingPage/tabulations/projects/project.config'
import ProjectTemplate from './landingPage/tabulations/projects/ProjectTemplate'
import "./landingPage/Landing.css"

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path='/' element={<LandingPage/>} />
        {projects.map((p) => (
          <Route
            path={`/Project/${p.title}`}
            key={p.title}
            element={
              <ProjectTemplate
                title={p.title}
                description={p.description}
                skills={p.skills}
                img={p.img}
                links={p.links}
              />
            }
          />
        ))}
      </Routes>
    </BrowserRouter>
  )
}

export default App
