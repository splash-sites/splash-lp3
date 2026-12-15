import type { ImageMetadata } from 'astro';
import projects from '../data/portfolio.json';
import ortopedia from '../assets/portfolio/dr-rafael-moreira.png';
import integra from '../assets/portfolio/clinica-integra-saude.png';

export type Project = (typeof projects)[number];
export const PROJECTS: Project[] = projects;
export const PROJECT_IMAGES: Record<string, ImageMetadata> = {
  'dr-rafael-moreira.png': ortopedia,
  'clinica-integra-saude.png': integra,
};
export const CONCEITO_TEXTO =
  'Estes são projetos conceito: clínicas e médicos fictícios, criados pela Splash para mostrar como trabalhamos. Não são clientes reais.';
