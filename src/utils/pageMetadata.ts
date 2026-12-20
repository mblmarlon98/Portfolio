import pages from '../data/pageMetadata.json';
import { gameProjects } from '../data/gameProjects';
export const siteUrl = 'https://mblmarlon.com';
export const projectPath = (title: string) => '/my-portfolio/game/projects/' + encodeURIComponent(title.toLowerCase().replace(/\s+/g, '-'));
export const normalizePath = (path: string) => path.replace(/\/+$/, '') || '/';
export function getPageMetadata(pathname: string) {
  const path = normalizePath(pathname);
  const page = (pages as Record<string, {title: string; description: string}>)[path];
  const project = gameProjects.projectList.find(p => projectPath(p.title) === path);
  return { ...(page || (project ? {title: `${project.title} | Marlon Berdefy`, description: project.description} : {title: 'Page Not Found | Marlon Berdefy', description: 'This page could not be found. Explore Marlon Berdefy’s portfolio.'})),
    url: siteUrl + (path === "/" ? "/" : path + "/"), image: project?.img.url ? siteUrl + project.img.url : siteUrl + '/Logo.png', noindex: !page && !project };
}
