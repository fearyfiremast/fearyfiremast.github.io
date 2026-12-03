type ATFOptionProps = {
  label: string
  isActive: boolean
}

/**
 * One of the options that the 'Above the Fold' section cycles through. Non-active options
 * are faded until hovered.
 * @param label - Text shown in the option
 * @param isActive - Whether this is the option currently being shown
 * @returns
 */
const ATFOption = ({label, isActive}: ATFOptionProps) => {
  return (
    <button
      type="button"
      aria-pressed={isActive}
      className={`w-full h-16 lg:h-24 text-3xl lg:text-5xl font-bold uppercase text-white transition duration-200 ${
        isActive ? 'bg-primary' : 'bg-secondary opacity-40 hover:opacity-80 focus-visible:opacity-100'
      }`}
    >
      {label}
    </button>
  )
}

export default ATFOption
