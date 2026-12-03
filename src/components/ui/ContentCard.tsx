import React from 'react'

export interface ContentCardProps {
  category: string
  title: string
  description: string | React.ReactNode
  buttonText?: string
  image: string
}

const ContentCard: React.FC<ContentCardProps> = ({
  category,
  title,
  description,
  buttonText,
  image
}) => {
  return (
    <div
  className="min-h-142 max-h-165 rounded-3xl px-8 lg:px-12 py-10 flex flex-col lg:flex-row gap-12 items-stretch w-250 max-w-full mx-auto backdrop-blur-sm border border-surface-light bg-cover bg-center"
  style={{ backgroundImage: 'url(/CAROUSEL_CARD_BG.png)' }}
>
  <div className="flex-1 flex flex-col items-start text-white justify-center">
    <h4 className="text-sm font-bold tracking-widest uppercase mb-6">
      {category}
    </h4>

    <h3 className="text-4xl font-bold mb-4">{title}</h3>

    <p className="text-text-secondary text-sm leading-relaxed mb-8 line-clamp-4">
      {description}
    </p>

    {buttonText && (
      <button className="border border-white/30 hover:border-white transition-colors rounded-lg px-8 py-3 text-sm">
        {buttonText}
      </button>
    )}
  </div>

  <div className="flex-1 min-w-0 w-full min-h-100 rounded-2xl overflow-hidden">
    <img
      src={image}
      alt={title}
      className="w-full h-full object-cover object-center"
    />
  </div>
</div>
  )
}

export default ContentCard
