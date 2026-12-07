type TagProps = {
  label: string
  hasShadow?: boolean
  className?: string
}

/**
 * Pill shaped label used to categorise projects.
 * @param label - Text shown in the tag
 * @param hasShadow - Whether the tag has a drop shadow. Defaults to true
 * @param className - Extra classes, e.g. for positioning
 * @returns
 */
const Tag = ({label, hasShadow = true, className = ''}: TagProps) => {
  return (
    <span
      className={`inline-block px-4 py-1 rounded-full bg-white hover:bg-secondary text-text-normal-dark hover:text-white text-base md:text-lg font-bold ${
        hasShadow ? 'shadow-[5px_6px_4px_rgba(0,0,0,0.25)]' : ''
      } ${className} transition-colors duration-200`}
    >
      {label}
    </span>
  )
}

export default Tag
