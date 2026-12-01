import ProjectTemplate, { type ProjectProps } from "./projects/ProjectTemplate"
import epitechLogo from "../../../assets/Epitech.png"
import DeodisLogo from "../../../assets/Deodis.png"
import ACRLogo from "../../../assets/ACR.png"
import CSALogo from "../../../assets/CSA.webp"
import { findSkill, frameworks, languages, SkillName } from "./Skills/skills.config"
import { projects } from "./projects/project.config"

const Project : ProjectProps = {
    title : "Test",
    description : "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur.",
    skills : [findSkill(SkillName.C_CPP), languages[1], frameworks[1]],
    img : [epitechLogo, DeodisLogo, ACRLogo, CSALogo],
    links : [
        {
          display : "Test",
          url : ""
        }
    ]
}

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
