import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import Portfolio from './pages/Portfolio/Portfolio';
import GamePortfolio from "./pages/Portfolio/GamePortfolio/GamePortfolio";
import { gameProjects } from "./data/gameProjects";
import ProjectDetailComponent from "./components/ProjectDetailComponent/ProjectDetailComponent";
import { ProjectDetail } from './types/Project';
import "./globalStyles.scss";
import Navbar from "./components/Navbar/Navbar";
import WebPortfolio from "./pages/Portfolio/WebPortfolio/WebPortfolio";
import GameProjects from './pages/Projects/GameProjects/GameProjects';
import AboutMe from "./pages/AboutMe/AboutMe";
import RouteMeta from "./components/RouteMeta";
import Stewart from "./pages/Stewart/Stewart";
import NotFound from "./pages/NotFound";

import "./review.scss";

export function SiteContent() {
  return <>
    <RouteMeta />
    <a className="skip-link" href="#main-content">Skip to content</a>
    <Navbar />
    <main id="main-content" tabIndex={-1}>
                    <Routes>
                        <Route path="/my-portfolio/game/projects/stewart" element={<Stewart />} />
                        {/* Home */}
                        <Route path="/" element={<Home />} />

                        {/* About Me */}
                        <Route path="/about-me" element={<AboutMe />} />

                        {/* Portfolio */}
                        <Route path="/my-portfolio" element={<Portfolio />} />
                        <Route path="/my-portfolio/game" element={<GamePortfolio />} />
                        <Route path="/my-portfolio/game/projects" element={<GameProjects />} />
                        <Route path="/my-portfolio/web" element={<WebPortfolio />} />

                        {/* Dynamically Generated Game Project Routes */}
                        {gameProjects.projectList.map((project: ProjectDetail) => (
                            <Route
                                key={project.title}
                                path={`/my-portfolio/game/projects/${encodeURIComponent(
                                    project.title.toLowerCase().replace(/\s+/g, "-")
                                )}`}
                                element={<ProjectDetailComponent key={project.title} projectDetail={project} />}
                            />
                        ))}

                        {/* Fallback */}
                        <Route path="*" element={<NotFound />} />
                    </Routes>
    </main>
  </>;
}

export default function Router() {
  return <BrowserRouter><SiteContent /></BrowserRouter>;
}
