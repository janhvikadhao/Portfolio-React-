import React from "react";
import ProjectCard from "./ProjectCard";

const Projects = () => {
  return (
    <div id="Projects" className="p-10 md:p-24 text-white ">
      <h1 className="text-2xl md:text-4xl text-white font-bold">Projects</h1>
      <div className="py-12 px-8 flex flex-wrap gap-5">
        <ProjectCard
          title="Blogging Website"
          main="A content-driven platform for creating, publishing, and managing blog posts with a clean, user-friendly interface."
        />
        <ProjectCard
          title="Youtue Clone"
          main="A video-sharing interface featuring video playback, search, and channel-style layouts."
        />
        <ProjectCard
          title="Netflix Clone"
          main="A responsive streaming platform UI showcasing movies and series with dynamic browsing and modern design."
        />
      </div>
    </div>
  );
};

export default Projects;
