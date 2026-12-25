import type { ReactNode } from "react";

type BoundaryLocation = "Top" | "Bottom";

type ThemeBoundaryProps = {
  position: BoundaryLocation,
};

type ThemeContainerProps = {
  themeLabel: string,
  children: ReactNode,
  containerClasses?: string
};

const ThemeContainer = ({themeLabel, children, containerClasses}: ThemeContainerProps) => {

  /**
   * Internal React Component. Helps set themeLabels that work intuitively for large compoents.
   * Original usecase is to handle the size difference in the `ProjectCard` list on home.tsx for desktop and mobile devices
   * @returns ReactNode
   */
  const ThemeBoundary = ({position}: ThemeBoundaryProps) => {
    const stdClasses: string = "absolute h-20 w-full opacity-0";

    // only plan to support 2 positions
    // Note: That the positioning of 80 is based only on the sizing of the ProjectCard components.
    if(position == "Top") return <hr className={`${stdClasses} top-80`} data-themeLabel={themeLabel}/>;
    else if(position == "Bottom") return <hr className={`${stdClasses} bottom-80`} data-themeLabel={themeLabel}/>;
  }
  
  return (
    <div className={`relative ${containerClasses}`}>
      <ThemeBoundary position={'Top'}/>
      {children}
      <ThemeBoundary position={'Bottom'}/>
    </div>
  )
}

export default ThemeContainer;