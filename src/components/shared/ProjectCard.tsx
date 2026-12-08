import { Link } from "react-router"

import Tag from "./Tag"

type ProjectCardProps = {
  slug: string
  title: string
  tag: string
  imgUrl?: string
  imgAlt?: string
  className?: string
}

/**
 * Small card that links to a project's write up. Takes on the primary colour on hover.
 * @param slug - Project identifier, used for the write up link
 * @param title - Project title
 * @param tag - Label for the tag on the image
 * @param imgUrl - Image to show. Falls back to a placeholder
 * @param imgAlt - Alt text for the image
 * @param className - Extra classes, e.g. for sizing
 * @returns
 */
const ProjectCard = ({slug, title, tag, imgUrl, imgAlt = '', className = ''}: ProjectCardProps) => {
  return (
    <Link
      to={`/writeups/${slug}`}
      className={`flex flex-col gap-6 p-4 lg:p-6 bg-white text-text-normal-dark hover:bg-primary hover:text-white focus-visible:bg-primary focus-visible:text-white shadow-[10px_12px_4px_rgba(10,9,9,0.1)] transition-colors duration-200 ${className}`}
    >
      <div className="relative">
        <img
          className="w-full aspect-[373/345] object-cover rounded-[5px]"
          src={imgUrl || 'https://placehold.co/373x345/a3a3a3/white'}
          alt={imgAlt}
        />
        <Tag label={tag} className="absolute -right-3 -bottom-4" />
      </div>
      <h3 className="font-bold text-xl lg:text-2xl xl:text-3xl">
        {title}
      </h3>
    </Link>
  )
}

export default ProjectCard
