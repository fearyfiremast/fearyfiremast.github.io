export interface WUT_body_img {
  type: 'img'
  url: string
  alt: string
  caption: string
}

const WriteUpImg = ({url, alt, caption}: Omit<WUT_body_img, 'type'>) => {
  return (
    <div className="bg-gray-700 flex max-md:flex-col group md:px-2 md:py-3">
      <div className="object-cover max-md:self-center max-md:mt-7 max-md:px-5 group-hover:scale-101 transition-all duration-150">
        <img src={url ? url : 'https://placehold.co/500x320'} alt={alt ?? ''} className="h-full"/>
      </div>
      <p className="min-w-[25%] text-white text-[17px] p-5">
        {caption}
      </p>
    </div>
  )
}

export default WriteUpImg