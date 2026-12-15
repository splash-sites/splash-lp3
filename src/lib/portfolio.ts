import type { ImageMetadata } from 'astro';
import projects from '../data/portfolio.json';
import ortopedia from '../assets/portfolio/dr-rafael-moreira-pagina.webp';
import integra from '../assets/portfolio/clinica-integra-saude-pagina.webp';

export type Project = (typeof projects)[number];
export const PROJECTS: Project[] = projects;
// Capturas da PAGINA INTEIRA das demos no ar (1280 de largura). O card rola a captura de cima a baixo.
export const PROJECT_IMAGES: Record<string, ImageMetadata> = {
  'dr-rafael-moreira-pagina.webp': ortopedia,
  'clinica-integra-saude-pagina.webp': integra,
};
// Unica frase de introducao do portfolio (15/12/2026). [VERA: conferir a frase neutra que substituiu o aviso de "projeto conceito"]
export const PORTFOLIO_INTRO = 'Modelos criados pela Splash para mostrar como trabalhamos.';
