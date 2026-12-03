import type { ProjectProps } from "./ProjectTemplate"
import { nanoTekSpice } from "./projectsConfigs/NanoTekSpice.config"
import { cyberPeaceTracer } from "./projectsConfigs/CyberPeaceTracer.config"
import { skyRadar } from "./projectsConfigs/SkyRadar.config"
import { arcade } from "./projectsConfigs/Arcade.config"
import { fiveMinutesToSurvive } from "./projectsConfigs/FiveMinutesToSurvive.config"
import { raytracer } from "./projectsConfigs/Raytracer.config"
import { aHatchlingsJourney } from "./projectsConfigs/AHatchlingsJourney.config"

export const projects: ProjectProps[] = [
    nanoTekSpice,
    cyberPeaceTracer,
    skyRadar,
    arcade,
    fiveMinutesToSurvive,
    raytracer,
    aHatchlingsJourney,
]
