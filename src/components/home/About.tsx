const CURRENT_ROLES: string[] = [
  'VP Scoping @ Blueprint SFU',
  'Com-Sci student at SFU',
]

const PREVIOUS_ROLES: string[] = [
  'CTA @ CIP Modular',
]

type AboutProps = {
  themeLabel: string;
}

/**
 * 'About' section of the homepage. A photo overlaps a quote panel, which in turn overlaps
 * a larger panel holding my roles.
 * @returns
 */
const About = ({themeLabel=""}: AboutProps) => {
  return (
    <section id="about" className="scroll-mt-20 mt-16 lg:mt-24" data-themeLabel={themeLabel}>
      <h2 className="mb-10 text-4xl lg:text-5xl xl:text-[3.5rem] font-bold text-gray-700">
        about
      </h2>
      {/* Bottom padding makes room for the main panel running past the photo.
          isolate keeps the z-indexes below local, so they never compete with the nav bar */}
      <div className="isolate flex max-md:flex-col md:pb-12">
        <img
          className="relative z-20 self-start object-cover shadow-[11px_9px_4px_rgba(0,0,0,0.25)] shrink-0
                    max-md:w-[85%] max-md:h-72 md:w-[36%] md:aspect-[470/448]"
          src="https://placehold.co/470x448/a3a3a3/white"
          alt=""
        />
        {/* Text panels */}
        <div className="flex flex-1 flex-col max-md:-mt-8 md:-ml-8 md:mt-18 md:-mb-12 bg-secondary text-white shadow-[11px_9px_4px_rgba(0,0,0,0.25)] transition-colors duration-200">
          {/* Quote panel. From md up it pokes out above the main panel's top edge */}
          <blockquote className="relative z-10 flex items-center justify-center md:w-[78%] md:-mt-9 py-6 lg:py-10 pr-6 pl-6 max-md:pt-14 md:pl-14 text-center bg-primary font-bold text-xl lg:text-2xl [text-shadow:0_2px_4px_rgba(0,0,0,0.25)] shadow-[11px_9px_4px_rgba(0,0,0,0.25)] transition-colors duration-200">
            {/* Capped line length keeps the quote a compact block, as in the design */}
            <p className="max-w-[26ch]">
              I enjoy solving real people’s, real problems. Collaborating, and communicating on impactful technical projects is a strong motivator for me.
            </p>
          </blockquote>
          {/* Current and Prev activities
              Side by side when there's room, otherwise stacked */}
          <div className="flex flex-wrap gap-x-16 gap-y-6 p-6 md:pl-14">
            <div>
              <h3 className="font-bold text-xl lg:text-2xl">Currently:</h3>
              <ul className="list-disc pl-6 font-bold text-base lg:text-lg">
                {CURRENT_ROLES.map((role) => <li key={role}>{role}</li>)}
              </ul>
            </div>
            <div>
              <h3 className="font-bold text-xl lg:text-2xl">Prev:</h3>
              <ul className="list-disc pl-6 font-bold text-base lg:text-lg">
                {PREVIOUS_ROLES.map((role) => <li key={role}>{role}</li>)}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default About
