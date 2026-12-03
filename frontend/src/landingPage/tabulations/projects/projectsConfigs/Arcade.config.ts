import type { ProjectProps } from "../ProjectTemplate"
import { findSkill, SkillName } from "../../Skills/skills.config"

export const arcade: ProjectProps = {
    title: "Arcade",
    description:
        "A gaming platform in C++ where games and graphical libraries are shared libraries loaded at runtime. Any game can be played with any graphical backend, and the player can switch between them without restarting the program.\n" +
        "To make this work, the core, the games and the graphical libraries only communicate through common interfaces.\n" +
        "I worked with another group to define this shared architecture, so that their libraries and ours were fully interchangeable.\n" +
        "It taught me a lot about modular design, dynamic loading and agreeing on a clear contract between independent teams.",
    img: [],
    skills: [
        findSkill(SkillName.C_CPP),
        // findSkill(SkillName.ARCHITECTURE), // MISSING SKILL: Architecture (modular)
    ],
    links: [
        { display: "Github Repository", url: "" },
    ],
}
