import type { ProjectProps } from "../ProjectTemplate"
import { findSkill, SkillName } from "../../Skills/skills.config"

import chip4030 from "../../../../../assets/projects_img/nts/4030_Pinout-white.webp"
import chip4069 from "../../../../../assets/projects_img/nts/4069_Pinout-white.webp"
import chip4071 from "../../../../../assets/projects_img/nts/4071_Pinout-white.webp"
import chip4081 from "../../../../../assets/projects_img/nts/4081_Pinout-white.webp"
import logicGates from "../../../../../assets/projects_img/nts/logicGates.jpeg"

export const nanoTekSpice: ProjectProps = {
    title: "NanoTekSpice",
    description:
        "A logic circuit simulator written in C++. The program reads a circuit description made of components (inputs, outputs, logic gates, chips) linked together by pins, then simulates how signals propagate through it tick by tick.\n" +
        "The main goal of the project was software design: every component is built on a common interface so new gates and chips can be added without touching the core of the simulator.\n" +
        "It was a good exercise in object-oriented programming, polymorphism and building an architecture that stays easy to extend.",
    img: [logicGates, chip4030, chip4069, chip4071,chip4081],
    skills: [
        findSkill(SkillName.C_CPP),
        // findSkill(SkillName.OOP),          // MISSING SKILL: Object-Oriented Programming
        // findSkill(SkillName.ARCHITECTURE), // MISSING SKILL: Architecture
    ],
    links: [
        { display: "Github Repository", url: "https://github.com/aludnier/NanoTeckSpice" },
    ],
}
