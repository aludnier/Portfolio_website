import type { ProjectProps } from "../ProjectTemplate"
import { findSkill, SkillName } from "../../Skills/skills.config"

export const fiveMinutesToSurvive: ProjectProps = {
    title: "5 Minute to Survive",
    description:
        "A 3D game made in Godot during an Epitech Game Jam. The theme was \"5 minutes: time must be a resource\", so the whole game is built around a five-minute clock that the player has to manage while surviving.\n" +
        "The gameplay is inspired by zombie modes found in classic shooters: waves of enemies, constant pressure and quick decisions.\n" +
        "Everything, from the game logic to the enemies' behaviour, was written in GDScript within the limited time of the jam.",
    img: [],
    skills: [
        findSkill(SkillName.GODOT),
        findSkill(SkillName.GDSCRIPT),
    ],
    links: [
        { display: "Github Repository", url: "" },
    ],
}
