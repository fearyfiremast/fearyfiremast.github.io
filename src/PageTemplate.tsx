import type { ReactNode } from "react"

type PageTemplateProps = {
  children: ReactNode;
  className?: string;
}

const PageTemplate = ({children, className}: PageTemplateProps) => {
  return (
    <div className={`mx-auto w-full max-2xl:px-4 max-w-360 ${className}`}>
      {children}
    </div>
  )
}

export default PageTemplate