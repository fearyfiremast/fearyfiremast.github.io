//import { Link } from "react-router"

import PageTemplate from "../PageTemplate"
import ProjectCard from "../components/shared/ProjectCard"
//import { PROJECTS } from "../constants/Project"
import HighlightedProject from "../components/home/HighlightedProject"
import ATFHome from "../components/home/ATFHome"
import About from "../components/home/About"

// TODO: Replace with projects from PROJECTS
const PLACEHOLDER_CARDS = [
  { slug: 'test', title: 'Creating an awesome project for people', tag: 'Communication' },
  { slug: 'blueprint-website-v2', title: 'Creating an awesome project for people', tag: 'Tech' },
  { slug: 'cip-cta', title: 'Creating an awesome project for people', tag: 'Tech' },
];

const Home = () => {

  /*
  const highlightedArticles: string[] = [
    'test',
    'blueprint-website-v2',
    'cip-cta'
  ];
    */

  return (
    <PageTemplate>
      <ATFHome />
      {/* Project Showcase */}
      <section>
        <h2 className="text-right mb-10 text-4xl lg:text-5xl xl:text-[3.5rem] font-bold text-gray-700">
          projects
        </h2>
        <HighlightedProject />
        {/* 1 column below 520px, 2 columns up to md, then 3. Cards stretch to fill their column */}
        <div className="grid min-[520px]:grid-cols-2 md:grid-cols-3 gap-6 lg:gap-10 xl:gap-14 mt-12 lg:mt-16">
          {PLACEHOLDER_CARDS.map((card) =>
            <ProjectCard
              key={card.slug}
              slug={card.slug}
              title={card.title}
              tag={card.tag}
              // Shorter image while the cards are a single column
              className="max-[520px]:[&_img]:aspect-[4/3]"
            />
          )}
        </div>
      </section>
      <About />
    </PageTemplate>
  )
}

export default Home