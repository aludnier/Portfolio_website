import type { ProjectProps } from "../ProjectTemplate"
import { findSkill, SkillName } from "../../Skills/skills.config"

export const raytracer: ProjectProps = {
    title: "Raytracer",
    description:
        "A rendering engine written in C++ that produces images using ray tracing. It simulates light rays travelling through a 3D scene to compute what each pixel should look like, including shading and the way objects interact with light.\n" +
        "Scenes are described in a configuration file, which is parsed to build the scene and render it to an image.\n" +
        "The engine relies on a plugin system, so new primitives or features can be added without modifying the core.\n" +
        "It combined maths, object-oriented design and an extensible architecture in a single project.",
    img: [],
    skills: [
        findSkill(SkillName.C_CPP),
        // findSkill(SkillName.OOP),          // MISSING SKILL: Object-Oriented Programming
        // findSkill(SkillName.ARCHITECTURE), // MISSING SKILL: Architecture
    ],
    links: [
        { display: "Github Repository", url: "" },
    ],
}
