//import { Link } from "react-router"

import PageTemplate from "../PageTemplate"
//import ProjectCard from "../components/home/ProjectCard"
//import { PROJECTS } from "../constants/Project"
//import HighlightedProject from "../components/home/HighlightedProject"
import ATFHome from "../components/home/ATFHome"

const Home = () => {

  const highlightedArticles: string[] = [
    'test',
    'blueprint-website-v2',
    'cip-cta'
  ]

  return (
    <PageTemplate>
      <ATFHome />
    </PageTemplate>
  )
}

export default Home