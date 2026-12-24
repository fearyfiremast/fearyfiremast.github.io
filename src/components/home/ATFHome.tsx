import ATFOption from "./ATFOption"

const ATF_OPTIONS: string[] = [
  'Websites',
  'Data Pipelines',
  'Experiences'
]

type ATFHomeProps = {
  themeLabel: string;
};

/**
 * 'Above the Fold' component that highlights who I am and what I am about on the homepage
 * @returns
 */
const ATFHome = ({themeLabel = ""}: ATFHomeProps) => {

  // TODO: Replace with state that cycles on a timer and also controls the image
  const activeOption: string = ATF_OPTIONS[0]

  return (
    <section className="flex max-md:flex-col md:h-120 lg:h-150 mb-16 md:mt-8 gap-6 md:gap-[clamp(1rem,7vw_-_2.5rem,5rem)]" data-themeLabel={themeLabel}>
      {/* Sits below the options on mobile */}
      <img
        className="max-md:order-last w-full h-64 md:w-[53%] md:h-full object-cover"
        src="https://placehold.co/760x685/a3a3a3/white"
        alt=""
      />
      <div className="flex flex-col flex-1">
        <h1 className="flex grow items-center justify-center text-center max-md:py-12 max-md:text-[clamp(3rem,17vw,3.25rem)] max-md:leading-none md:text-4xl lg:text-5xl xl:text-6xl">
          <span>Xander is <em><strong className="max-md:block">Creating...</strong></em></span>
        </h1>
        <div className="flex flex-col gap-3">
          {ATF_OPTIONS.map((option) =>
            <ATFOption
              key={option}
              label={option}
              isActive={option === activeOption}
            />
          )}
        </div>
      </div>
    </section>
  )
}

export default ATFHome
