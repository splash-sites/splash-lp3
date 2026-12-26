import type { ImageMetadata } from 'astro';
import projects from '../data/portfolio.json';
import firenze from '../assets/portfolio/clinica-firenze-pagina.webp';
import lenzi from '../assets/portfolio/dr-caetano-lenzi-pagina.webp';

export type Project = (typeof projects)[number];
export const PROJECTS: Project[] = projects;
// Capturas da PAGINA INTEIRA das demos no ar (1280 de largura). O card rola a captura de cima a baixo.
export const PROJECT_IMAGES: Record<string, ImageMetadata> = {
  'clinica-firenze-pagina.webp': firenze,
  'dr-caetano-lenzi-pagina.webp': lenzi,
};
// Unica frase de introducao do portfolio (15/12/2026).
export const PORTFOLIO_INTRO = 'Modelos criados pela Splash para mostrar como trabalhamos.';
