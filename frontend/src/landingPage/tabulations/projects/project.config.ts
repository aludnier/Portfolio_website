// TODO: adjust these import paths to match your project structure
import type { ProjectProps } from "./ProjectTemplate"
import { findSkill, SkillName } from "./../Skills/skills.config"

/*
 * MISSING SKILLS (not in SkillName yet, lines are commented out below):
 *   - Object-Oriented Programming (NanoTekSpice, Raytracer)
 *   - Architecture                (NanoTekSpice, Arcade, Raytracer)
 *   - Optimisation                (SkyRadar)
 *   - Algorithmics                (SkyRadar)
 * Once added to skills.tsx, uncomment the lines marked "// MISSING SKILL".
 */

export const projects: ProjectProps[] = [
    {
        title: "NanoTekSpice",
        description:
            "A logic circuit simulator written in C++. The program reads a circuit description made of components (inputs, outputs, logic gates, chips) linked together by pins, then simulates how signals propagate through it tick by tick. " +
            "The main goal of the project was software design: every component is built on a common interface so new gates and chips can be added without touching the core of the simulator. " +
            "It was a good exercise in object-oriented programming, polymorphism and building an architecture that stays easy to extend.",
        img: [],
        skills: [
            findSkill(SkillName.C_CPP),
            // findSkill(SkillName.OOP),          // MISSING SKILL: Object-Oriented Programming
            // findSkill(SkillName.ARCHITECTURE), // MISSING SKILL: Architecture
        ],
        links: [],
    },
    {
        title: "CyberPeace Tracer",
        description:
            "Built during the Epitech HackathonWeek in partnership with the CyberPeace Institute. The challenge was to improve how cyberattacks are visualised on their CyberPeace Tracer platform, which documents attacks against civil society and critical infrastructure. " +
            "My team created a website that plots these cyberattacks on a world view using the CyberPeace databases, making it easier to see where attacks happen and how they are spread across the globe. " +
            "It was a short, intense project, mixing data handling, front-end development and teamwork under a tight deadline.",
        img: [],
        skills: [
            findSkill(SkillName.TYPESCRIPT),
            findSkill(SkillName.HTML_CSS),
        ],
        links: [],
    },
    {
        title: "SkyRadar",
        description:
            "A simulator of scheduled flights displayed on a map. Aircraft follow their planned routes in real time and the program detects and handles collisions between them. " +
            "With hundreds of moving entities, comparing every pair of aircraft quickly became too slow, so I implemented a QuadTree to split the map into regions and only test nearby aircraft against each other. " +
            "This project was mostly about performance: choosing the right data structure, measuring, and optimising a C program that has to stay smooth while rendering.",
        img: [],
        skills: [
            findSkill(SkillName.C_CPP),
            findSkill(SkillName.CSFML_SFML),
            // findSkill(SkillName.OPTIMISATION), // MISSING SKILL: Optimisation
            // findSkill(SkillName.ALGORITHMICS), // MISSING SKILL: Algorithmics
        ],
        links: [],
    },
    {
        title: "Arcade",
        description:
            "A gaming platform in C++ where games and graphical libraries are shared libraries loaded at runtime. Any game can be played with any graphical backend, and the player can switch between them without restarting the program. " +
            "To make this work, the core, the games and the graphical libraries only communicate through common interfaces. " +
            "I worked with another group to define this shared architecture, so that their libraries and ours were fully interchangeable. " +
            "It taught me a lot about modular design, dynamic loading and agreeing on a clear contract between independent teams.",
        img: [],
        skills: [
            findSkill(SkillName.C_CPP),
            // findSkill(SkillName.ARCHITECTURE), // MISSING SKILL: Architecture (modular)
        ],
        links: [],
    },
    {
        title: "5 Minute to Survive",
        description:
            "A 3D game made in Godot during an Epitech Game Jam. The theme was \"5 minutes: time must be a resource\", so the whole game is built around a five-minute clock that the player has to manage while surviving. " +
            "The gameplay is inspired by zombie modes found in classic shooters: waves of enemies, constant pressure and quick decisions. " +
            "Everything, from the game logic to the enemies' behaviour, was written in GDScript within the limited time of the jam.",
        img: [],
        skills: [
            findSkill(SkillName.GODOT),
            findSkill(SkillName.GDSCRIPT),
        ],
        links: [],
    },
    {
        title: "Raytracer",
        description:
            "A rendering engine written in C++ that produces images using ray tracing. It simulates light rays travelling through a 3D scene to compute what each pixel should look like, including shading and the way objects interact with light. " +
            "Scenes are described in a configuration file, which is parsed to build the scene and render it to an image. " +
            "The engine relies on a plugin system, so new primitives or features can be added without modifying the core. " +
            "It combined maths, object-oriented design and an extensible architecture in a single project.",
        img: [],
        skills: [
            findSkill(SkillName.C_CPP),
            // findSkill(SkillName.OOP),          // MISSING SKILL: Object-Oriented Programming
            // findSkill(SkillName.ARCHITECTURE), // MISSING SKILL: Architecture
        ],
        links: [],
    },
    {
        title: "A Hatchling's Journey",
        description:
            "A 3D game made in Godot during an Epitech Game Jam, around the theme \"the tide and a chicken\". The game is inspired by Crossy Road: the player guides a small chick across a 3D world full of obstacles while the tide adds pressure to keep moving forward. " +
            "It was built from scratch in GDScript in a very short time, which meant prioritising the core gameplay loop, level generation and a clear visual style.",
        img: [],
        skills: [
            findSkill(SkillName.GODOT),
            findSkill(SkillName.GDSCRIPT),
        ],
        links: [],
    },
]
