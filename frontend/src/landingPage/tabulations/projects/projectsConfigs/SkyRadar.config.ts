import type { ProjectProps } from "../ProjectTemplate"
import { findSkill, SkillName } from "../../Skills/skills.config"

export const skyRadar: ProjectProps = {
    title: "SkyRadar",
    description:
        "A simulator of scheduled flights displayed on a map. Aircraft follow their planned routes in real time and the program detects and handles collisions between them.\n" +
        "With hundreds of moving entities, comparing every pair of aircraft quickly became too slow, so I implemented a QuadTree to split the map into regions and only test nearby aircraft against each other.\n" +
        "This project was mostly about performance: choosing the right data structure, measuring, and optimising a C program that has to stay smooth while rendering.",
    img: [],
    skills: [
        findSkill(SkillName.C_CPP),
        findSkill(SkillName.CSFML_SFML),
        // findSkill(SkillName.OPTIMISATION), // MISSING SKILL: Optimisation
        // findSkill(SkillName.ALGORITHMICS), // MISSING SKILL: Algorithmics
    ],
    links: [
        { display: "Github Repository", url: "https://github.com/aludnier/SkyRadar" },
    ],
}
