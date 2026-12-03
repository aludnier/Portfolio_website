import type { ProjectProps } from "../ProjectTemplate"
import { findSkill, SkillName } from "../../Skills/skills.config"

export const aHatchlingsJourney: ProjectProps = {
    title: "A Hatchling's Journey",
    description:
        "A 3D game made in Godot during an Epitech Game Jam, around the theme \"the tide and a chicken\". The game is inspired by Crossy Road: the player guides a small chick across a 3D world full of obstacles while the tide adds pressure to keep moving forward.\n" +
        "It was built from scratch in GDScript in a very short time, which meant prioritising the core gameplay loop and a clear visual style.",
    img: [],
    skills: [
        findSkill(SkillName.GODOT),
        findSkill(SkillName.GDSCRIPT),
    ],
    links: [
        { display: "Game on itch.io", url: "https://ali-epitech.itch.io/a-hatching-s-journey" },
        { display: "Github Repository", url: "https://github.com/aludnier/gameJam-Turtlegame" },
    ],
}
