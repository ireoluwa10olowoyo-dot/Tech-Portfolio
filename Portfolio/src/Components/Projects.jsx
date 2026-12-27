import ProjectCard from "../CardComponents/ProjectCard";
import Recipe from "../assets/Recipe Website.png";
import GlasLetsGo from "../assets/GlasLet'sGo.png";
import ADHD from "../assets/ADHD.png";

function Projects() {
  return (
    <section className="min-h-screen bg-slate-950 px-8 py-20 text-white">
      <div className="mx-auto max-w-7xl">

        <h1 className="text-center text-4xl font-bold">
          Projects
        </h1>

      

        <div className="mt-14 grid gap-8 md:grid-cols-2 lg:grid-cols-3">

          <ProjectCard
            image={GlasLetsGo}
            title="GlasLet'sgow"
            description="Built a React and TypeScript frontend for discovering events using live weather, event data and AI-powered recommendations. Integrated with backend services capable of surfacing 300+ live events daily and earned an Honourable Mention at GUTS DYHTG 2025."
            framework="React"
            featured={true}
            link="https://github.com/shreyeahhs/GlasLet-sgow"
          />

          <ProjectCard
            image={ADHD}
            title="ADHD Scotland – Accessibility Passport"
            description="Collaborated with a team to develop a web application for ADHD Scotland that enables parents and teachers to create, manage and review personalised accessibility passports. Implemented role-based dashboards, interactive assessments and passport tracking to support communication and improve educational accessibility for children with ADHD."
            framework="React, JavaScript, Tailwind CSS"
            featured={true}
            link="https://github.com/uog-cose/uog-cose-socs-team-project-3-h-2026-sh21"
          />

          <ProjectCard
            image={Recipe}
            title="Recipe Sharing Website"
            description="Developed a full-stack Django application with secure authentication, personalised profiles and responsive recipe discovery features. Worked within a 5-person Agile team to build and integrate core platform functionality."
            framework="Django"
            featured={false}
            link="https://github.com/Shathaalaa/Recipe_Website"
          />

        </div>
      </div>
    </section>
  );
}

export default Projects;