//import { Link } from "react-router"

import PageTemplate from "../PageTemplate"
//import ProjectCard from "../components/home/ProjectCard"
//import { PROJECTS } from "../constants/Project"
import HighlightedProject from "../components/home/HighlightedProject"
import ATFHome from "../components/home/ATFHome"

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
      </section>
    </PageTemplate>
  )
}

export default Home