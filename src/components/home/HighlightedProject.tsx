import Tag from "../shared/Tag"

// TODO: Replace the placeholder content with a project from PROJECTS
const PLACEHOLDER_PROJECT = {
  title: 'Developing a database',
  description: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut',
  tag: 'Full-Stack',
}

/**
 * true: from lg up the tag sits under the title instead of on the image.
 * false: the tag always sits on the image.
 */
const EXPERIMENTAL = true

type HighlightedProjectProps = {
  themeLabel: string;
};

/**
 * Large card that features a single project on the homepage
 * @returns
 */
const HighlightedProject = ({themeLabel = ""}: HighlightedProjectProps) => {
  return (
    <article className="flex max-md:flex-col gap-4 md:gap-8 p-6 bg-primary text-white transition-colors duration-200 md:min-h-120 lg:min-h-150" data-themeLabel={themeLabel}>
      {/* Image is absolutely positioned so the text, not the image, sets the card height */}
      <div className="relative max-md:h-72 md:w-[59%] shrink-0 shadow-[5px_6px_4px_rgba(0,0,0,0.25)]">
        <img
          className="absolute inset-0 size-full object-cover"
          src="https://placehold.co/854x627/a3a3a3/white"
          alt=""
        />
        <Tag
          label={PLACEHOLDER_PROJECT.tag}
          className={`absolute md:-left-3 max-md:-right-3 -bottom-2 ${EXPERIMENTAL ? 'lg:hidden' : ''}`}
        />
      </div>
      <div className="flex flex-col gap-2 lg:gap-4">
        <div className="flex flex-col gap-2">
          <h3 className="uppercase font-bold text-3xl md:text-4xl lg:text-5xl">
            {PLACEHOLDER_PROJECT.title}
          </h3>
          {EXPERIMENTAL &&
            <Tag label={PLACEHOLDER_PROJECT.tag} className="self-start max-lg:hidden -ml-4 mt-2" />
          }
        </div>
        <p className="font-bold leading-normal tracking-[-0.01em] text-lg md:text-xl lg:text-2xl">
          {PLACEHOLDER_PROJECT.description}
        </p>
      </div>
    </article>
  )
}

export default HighlightedProject
