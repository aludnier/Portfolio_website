import { projects } from "./projects/project.config"

function ProjectsList() {
    return (
        <div>
            Project List
            <ul>
                {projects.map((p) => {
                    return <li><a href={`Project/${p.title}`}>{p.title}</a></li>
                })}
            </ul>
        </div>
    )
}

export default ProjectsList
