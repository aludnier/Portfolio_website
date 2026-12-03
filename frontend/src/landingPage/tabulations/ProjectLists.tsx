import { projects } from "./projects/project.config"
import { Link } from "react-router"

function ProjectsList() {
    return (
        <div>
            Project List
            <ul>
                {projects.map((p) => {
                    return <li key={p.title}><Link to={`/Project/${p.title}`}>{p.title}</Link></li>
                })}
            </ul>
        </div>
    )
}

export default ProjectsList
