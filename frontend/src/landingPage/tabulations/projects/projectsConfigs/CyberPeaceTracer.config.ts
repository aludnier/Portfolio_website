import type { ProjectProps } from "../ProjectTemplate"
import { findSkill, SkillName } from "../../Skills/skills.config"

import logo from "./../../../../../assets/projects_img/CyberPeace/CyberPeaceTracerLogo.png"
import App from "./../../../../../assets/projects_img/CyberPeace/CyberPeace.png"
import Datas from "./../../../../../assets/projects_img/CyberPeace/Datas.png"

export const cyberPeaceTracer: ProjectProps = {
    title: "CyberPeace Tracer",
    description:
        "Built during the Epitech HackathonWeek in partnership with the CyberPeace Institute. The challenge was to improve how cyberattacks are visualised on their CyberPeace Tracer platform, which documents attacks against civil society and critical infrastructure.\n" +
        "My team created a website that plots these cyberattacks on a world view using the CyberPeace databases, making it easier to see where attacks happen and how they are spread across the globe.\n" +
        "It was a short, intense project, mixing data handling, front-end development and teamwork under a tight deadline.",
    img: [logo, App, Datas],
    skills: [
        findSkill(SkillName.TYPESCRIPT),
        findSkill(SkillName.HTML_CSS),
        findSkill(SkillName.REACT)
    ],
    links: [
        { display: "Deployed Proejct", url: "https://github.com/rayan-ouer/cyberpeace_tracer"},
        { display: "Github Repository", url: "https://project-week-tau.vercel.app/" },
    ],
}
