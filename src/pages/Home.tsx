import { useState, useRef } from 'react'
import SlideUp from '../components/animations/SlideUp'
import FadeIn from '../components/animations/FadeIn'
import Carousel from '../components/ui/Carousel'
import ContentCard from '../components/ui/ContentCard'
import VerticalPosterCard from '../components/ui/VerticalPosterCard'
import ExperienceCard from '../components/ui/ExperienceCard'
import PartnersSection from '../components/ui/PartnersSection'
import NewsroomSection from '../components/ui/NewsroomSection'
import NewsletterSection from '../components/ui/NewsletterSection'
import { Swiper, SwiperSlide } from 'swiper/react'
import { Navigation, Pagination } from 'swiper/modules'
import 'swiper/css'
import 'swiper/css/navigation'
import 'swiper/css/pagination'

const PlayIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" className="text-white">
    <circle cx="12" cy="12" r="10" strokeWidth="1.5" />
    <path d="m10 8 6 4-6 4Z" fill="white" stroke="none" />
  </svg>
)

const PauseIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" className="text-white">
    <circle cx="12" cy="12" r="10" strokeWidth="1.5" />
    <rect x="9" y="8" width="2" height="8" fill="white" stroke="none" />
    <rect x="13" y="8" width="2" height="8" fill="white" stroke="none" />
  </svg>
)

const Home = () => {
  const [isPlaying, setIsPlaying] = useState(true)
  const videoRef = useRef<HTMLVideoElement>(null)

  const togglePlay = () => {
    if (videoRef.current) {
      if (videoRef.current.paused) {
        videoRef.current.play().then(() => setIsPlaying(true)).catch(e => console.error("Playback failed", e))
      } else {
        videoRef.current.pause()
        setIsPlaying(false)
      }
    }
  }

  return (
    <>
      <div className="bg-surface min-h-screen lg:pb-20">
        {/* Hero Section */}
        <div className="relative w-full text-white flex flex-col">
          {/* Background Video */}
          <div className="w-full h-[70vh] lg:h-screen aspect-video overflow-hidden bg-black relative">
            <video
              ref={videoRef}
              src="/hero_video.mp4"
              autoPlay
              loop
              playsInline
              className="w-full h-full object-cover"
              onPlay={() => setIsPlaying(true)}
              onPause={() => setIsPlaying(false)}
            />
            {/* SVG Arc Overlay at the bottom */}
            <div className="absolute bottom-0 left-0 w-full leading-none pointer-events-none z-10">
              <svg viewBox="0 0 1440 100" preserveAspectRatio="none" className="w-full h-24 md:h-32 lg:h-48">
                <path d="M0,0 Q720,200 1440,0 L1440,100 L0,100 Z" className="fill-surface" />
              </svg>
            </div>

            {/* Dark Overlay for video */}
            <div className="absolute inset-0 bg-[#000]/50 pointer-events-none"></div>
          </div>

          {/* Title Area - Bottom left of the hero content */}
          <div className="absolute bottom-[20%] md:bottom-[30%] lg:bottom-[40%] left-[10%] pointer-events-none">
            <SlideUp delay={0.2} yOffset={30}>
                <p className="text-sm md:text-base font-medium tracking-wide mb-3">Africa’s first feature film on Artificial Intelligence & young people</p>
              </SlideUp>
              <SlideUp delay={0.3} yOffset={30}>
                <h1 className="text-5xl md:text-6xl font-bold mb-4">Makemation</h1>
              </SlideUp>
              <SlideUp delay={0.4} yOffset={30}>
                <p className="text-sm font-medium tracking-wide"></p>
              </SlideUp>
            </div>

          {/* Play/Pause Button */}
          <div className="absolute inset-0 flex items-center justify-center z-20 pointer-events-none">
            <button 
              onClick={togglePlay} 
              className="hover:scale-110 transition-transform cursor-pointer drop-shadow-lg pointer-events-auto bg-black/20 hover:bg-black/40 rounded-full p-4"
              aria-label={isPlaying ? "Pause video" : "Play video"}
            >
              {isPlaying ? <PauseIcon /> : <PlayIcon />}
            </button>
          </div>
          </div>

        <div className="hero-carousel relative z-20">
          <Carousel>
            <ContentCard
              category="What we create"
              title="Productions"
              description="Creating films, documentaries, original series and screen-based stories that entertain, inspire and drive conversations."
              buttonText="View slate"
              // image="/HERO_CAROUSEL_IMG.png"
              image="/MAKEMATION_IMG.png"
            />
            {/* <ContentCard
              category="Original Series"
              title="Popular Jingo"
              description="Hosted By Toyosi Akerele-Ogunsiji, Popular Jingo Features Engaging Conversations With Leaders, Innovators, Creators And Changemakers Exploring Ideas, Opportunities And The Forces Shaping Africa And The World. Through Thoughtful Dialogue And Diverse Perspectives, The Series Creates A Space For Learning, Reflection And Meaningful Conversation."
              // image="/HERO_CAROUSEL_IMG.png"
              image="/Makemation-National-Youth-AI-Festivals-For-Website.jpg-1-819x1024.jpeg"
            /> */}
            <ContentCard
              category="Featured Experiences"
              title="Makemation National Youth AI Festivals"
              description="The Makemation National AI Festival is a multi-layered, immersive experience that combines storytelling, skills development, talent discovery and employment pathways within a single, integrated event format for young people across Nigeria."
              // image="/HERO_CAROUSEL_IMG.png"
              image="/Makemation-National-Youth-AI-Festivals-For-Website.jpg-1-819x1024.jpeg"
            />
            <ContentCard
              category="Featured Experiences"
              title="Afrobeat Policy Report Launch"
              description="Strategic partnership with Harvard University's Centre for African Societies and Economies (CSASE) and Harvard Law School to facilitate the local hosting of the inaugural Harvard Afrobeats Policy Report launch and an accompanying high-level industry convening that sought to promote evidence based research, policy dialogue and stakeholder collaboration to unlock the economic potential of Africa's music, culture and creative industries, while strengthening the ecosystem for data-driven growth, investment, innovation and global competitiveness."
              // image="/HERO_CAROUSEL_IMG.png"
              image="/Carousel_image/Afrobeat Policy Launch/IMG_0380 1.jpg"
            />
            <ContentCard
              category="Featured Experiences"
              title="AFRIFF"
              description="To drive local awareness of responsible AI adoption in Africa’s film and creative industries through AI creative masterclasses, industry dialogue and practical demonstrations, alongside the development of an AI in Filmmaking Policy Brief. The collaboration champions human centred innovation, creative ownership and responsible AI governance, positioning artificial intelligence as an enabler of African storytelling, cultural expression and creative industry growth."
              // image="/HERO_CAROUSEL_IMG.png"
              image="/Carousel_image/AFRIFF/IMG_2280.jpg"
            />
          </Carousel>
        </div>
      </div>
      <div className="relative w-full overflow-hidden pt-12 bg-surface">
        {/* Green SVG Background */}
        <div className="absolute inset-0 top-60 z-0 pointer-events-none">
          <svg width="100%" height="100%" viewBox="0 0 1440 1450" fill="none" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="none">
            <path fillRule="evenodd" clipRule="evenodd" d="M1453.96 1391.79C1453.96 1391.79 1195.14 1252.22 918.885 1472.59C642.63 1692.95 576.699 1147.18 364.467 1147.18C152.235 1147.18 36.72 1391.79 36.72 1391.79L-57 396.839C-57 396.839 20.6459 238.911 287.911 38.7463C555.176 -161.418 795.742 479.108 1027.04 479.108C1258.35 479.108 1503 4.95703 1503 4.95703L1453.96 1391.79Z" fill="#44BB3D" fillOpacity="0.3" />
          </svg>
        </div>

        <div className="relative z-10 mx-[10%]  flex flex-col gap-40">

          {/* Stories That Matter Block */}
          <div className="flex flex-col lg:flex-row gap-16 items-center">
            {/* Left Text */}
            <div className="flex-1 text-white">
              <SlideUp delay={0.1}>
                <p className="text-sm font-bold tracking-widest uppercase mb-4 text-white/80">Featured Projects</p>
              </SlideUp>
              <SlideUp delay={0.2}>
                <h2 className="text-4xl md:text-5xl font-bold mb-6">Stories That Matter</h2>
              </SlideUp>
              <SlideUp delay={0.3}>
                <p className="text-white/70 leading-relaxed max-w-md">
                  We develop and produce stories that connect audiences, celebrate African excellence and explore the possibilities of tomorrow.
                </p>
              </SlideUp>
            </div>

            {/* Right Carousel */}
            <div className="flex-1 w-full max-w-175 relative">
              <FadeIn delay={0.4}>
                <Swiper
                  modules={[Navigation]}
                  spaceBetween={30}
                  slidesPerView={1}
                  navigation={{
                    prevEl: '.stories-prev',
                    nextEl: '.stories-next',
                  }}
                  className="pb-"
                >
                  <SwiperSlide>
                    <VerticalPosterCard
                      image="/MAKEMATION_IMG.png"
                      footerText="View Productions"
                    />
                  </SwiperSlide>
                  {/* <SwiperSlide>
                    <VerticalPosterCard
                      // image="/AWOLOWO_IMG.png"
                      image="/Makemation-National-Youth-AI-Festivals-For-Website.jpg-1-819x1024.jpeg"
                      footerText="Currently in Development"
                    />
                  </SwiperSlide> */}
                  <SwiperSlide>
                    <VerticalPosterCard
                      // image="/HERO_CAROUSEL_IMG.png"
                      image="/Carousel_image/Gen. TY Danjuma/TY Danjuma Documentary Design.jpg"
                      footerText="Coming Soon"
                    />
                  </SwiperSlide>
                </Swiper>

                {/* Navigation Arrows */}
                <div className="absolute -bottom-15 left-1/2 -translate-x-1/2 flex gap-6 z-10">
                  <button className="stories-prev w-10 h-10 rounded-full border border-white flex items-center justify-center text-white hover:bg-white hover:text-surface transition-colors cursor-pointer disabled:opacity-50">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m15 18-6-6 6-6" /></svg>
                  </button>
                  <button className="stories-next w-10 h-10 rounded-full border border-white flex items-center justify-center text-white hover:bg-white hover:text-surface transition-colors cursor-pointer disabled:opacity-50">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m9 18 6-6-6-6" /></svg>
                  </button>
                </div>
              </FadeIn>
            </div>
          </div>

          {/* Featured Experiences Block */}
          <div className="flex flex-col items-center mt-12 w-full">
            {/* Header */}
            <div className="text-center text-white mb-16 relative w-full">
              <p className="text-sm font-bold tracking-widest uppercase mb-4 text-white/80">Featured Experiences</p>

              <div className="flex items-center justify-center gap-6 mb-6">

                <h2 className="text-3xl  font-bold">Designing Experiences That Inspire Action</h2>

              </div>

              <p className="text-white/70 leading-relaxed max-w-2xl mx-auto">
                We create experiences that bring together leaders, innovators, creators, policymakers and communities around the ideas shaping Africa's future.
              </p>

              {/* Navigation Arrows */}
              <div className="hidden lg:flex absolute right-0 top-1/2 -translate-y-1/2 gap-4">
                <button className="exp-prev w-12 h-12 rounded-full border border-white/30 flex items-center justify-center text-white hover:bg-white/10 transition-colors">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="m15 18-6-6 6-6" /></svg>
                </button>
                <button className="exp-next w-12 h-12 rounded-full border border-white/30 flex items-center justify-center text-white hover:bg-white/10 transition-colors">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="m9 18 6-6-6-6" /></svg>
                </button>
              </div>
            </div>

            {/* Wide Carousel */}
            <div className="w-full relative pb-12">
              <Swiper
                modules={[Navigation, Pagination]}
                spaceBetween={40}
                slidesPerView={1}
                centeredSlides={true}
                loop={true}
                navigation={{
                  prevEl: '.exp-prev',
                  nextEl: '.exp-next',
                }}
                pagination={{
                  el: '.custom-pagination',
                  clickable: true,
                  renderBullet: function (_index, className) {
                    return '<span class="' + className + ' custom-bullet"></span>';
                  },
                }}
                className="w-full max-w-300 mx-auto"
              >
                <SwiperSlide>
                  <ExperienceCard
                    title="Makemation Premiere"
                    description="Africa's Pioneering AI-Inspired Storytelling Franchise Driving Conversations Around Innovation, Education And The Future Of Work."
                    image="/Carousel_image/Makemation Premiere/5G3A0128.jpg"
                  />
                </SwiperSlide>
                <SwiperSlide>
                  <ExperienceCard
                    title="AFRIFF"
                    description="Connecting innovators and creators."
                    // image="/HERO_CAROUSEL_IMG.png"
                    image="/Carousel_image/AFRIFF/IMG_2280.jpg"
                  />
                </SwiperSlide>
                <SwiperSlide>
                  <ExperienceCard
                    title="Afrobeat Policy Launch"
                    description="Empowering the next generation of storytellers."
                    // image="/HERO_CAROUSEL_IMG.png"
                    image="/Carousel_image/Afrobeat Policy Launch/IMG_0380 1.jpg"
                  />
                </SwiperSlide>
                <SwiperSlide>
                  <ExperienceCard
                    title="Makemation Premiere"
                    description="Africa's Pioneering AI-Inspired Storytelling Franchise Driving Conversations Around Innovation, Education And The Future Of Work."
                    image="/Carousel_image/Makemation Premiere/TSKL5144.jpg"
                  />
                </SwiperSlide>
                <SwiperSlide>
                  <ExperienceCard
                    title="Afrobeat Policy Launch"
                    description="Empowering the next generation of storytellers."
                    // image="/HERO_CAROUSEL_IMG.png"
                    image="/Carousel_image/Afrobeat Policy Launch/IMG_0255.jpg"
                  />
                </SwiperSlide>
              </Swiper>

              {/* Custom Pagination Container */}
              <div className="custom-pagination flex justify-center gap-2 items-center mt-8"></div>
            </div>
          </div>


        </div>
      </div>
      {/* Humachines Creative Challenge Block */}
      <div className="flex flex-col lg:flex-row gap-16 items-center w-full px-6 md:px-12 lg:px-[10%] py-10 bg-surface">

        {/* Left Image */}
        <div className="flex-1 w-full relative flex justify-center items-center">
          <FadeIn>
            <img
              src="/HUMAN_MACHINES_IMG.png"
              alt="Humachines Creative Challenge"
              className="relative z-10 w-[90%] max-w-125 object-contain drop-shadow-2xl hover:scale-105 transition-transform duration-500"
            />
          </FadeIn>
        </div>

        {/* Right Text */}
        <div className="flex-1 text-white">
          <SlideUp delay={0.1}>
            <h2 className="text-4xl md:text-5xl font-bold mb-6 leading-tight">Humachines Creative Challenge</h2>
          </SlideUp>
          <SlideUp delay={0.2}>
            <p className="text-white/80 leading-relaxed mb-10 text-[17px] max-w-xl">
              Where Human Creativity Meets Artificial Intelligence. The Humachines Creative Challenge invites creators to produce original content using AI-powered tools, pushing the boundaries of storytelling, creativity and digital expression. Hosted through DeyMake, the challenge provides a platform for creators to experiment, showcase their work and compete for recognition while exploring the future of creative production.
            </p>
          </SlideUp>
          <SlideUp delay={0.3}>
            <div className="flex flex-col sm:flex-row gap-4">
              <button className="bg-primary text-white font-semibold py-3.5 px-8 rounded-lg hover:bg-primary-hover transition-colors shadow-lg shadow-primary/20">
                Learn More
              </button>
              <button className="border border-white/50 text-white font-semibold py-3.5 px-8 rounded-lg hover:bg-white/10 transition-colors">
                Join The Challenge
              </button>
            </div>
          </SlideUp>
        </div>

      </div>

      {/* Creative Technology & AI + Platforms Section */}
      <div className="relative w-full overflow-hidden bg-surface pt-24 pb-32">
        {/* Blue SVG Background */}
        <div className="absolute top-35 inset-0 z-0 pointer-events-none opacity-60 flex items-center justify-center">
          <svg width="100%" height="100%" viewBox="0 0 1440 1172" fill="none" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="none">
            <path fillRule="evenodd" clipRule="evenodd" d="M1394.73 1124.38C1394.73 1124.38 1155.82 1011.63 900.817 1189.66C645.812 1367.68 584.953 926.771 389.047 926.771C193.14 926.771 86.5106 1124.38 86.5106 1124.38L0 320.594C0 320.594 71.6731 193.009 318.379 31.3019C565.086 -130.405 787.146 387.057 1000.66 387.057C1214.17 387.057 1440 4.00464 1440 4.00464L1394.73 1124.38Z" fill="#1A237E" fillOpacity="0.3" />
          </svg>
        </div>

        <div className="relative z-10 mx-[10%] flex flex-col gap-32">

          {/* Creative Technology & AI */}
          <div className="flex flex-col text-center items-center text-white">
            <p className="text-sm font-bold tracking-widest uppercase mb-4 text-white/80">Creative Technology & AI</p>
            <h2 className="text-4xl md:text-5xl font-bold mb-6">Reimagining Storytelling Through Technology</h2>
            <p className="text-white/70 leading-relaxed max-w-2xl mb-12">
              We combine creativity and technology to create new forms of storytelling, audience engagement and content experiences. Capabilities include:
            </p>

            {/* Header controls layout */}
            <div className="w-full relative flex justify-center items-center mb-16">
              <button className="border border-white/30 text-white text-sm font-semibold py-3 px-8 rounded-md hover:bg-white/10 transition-colors">
                Explore Innovation
              </button>

              {/* Navigation Arrows for this carousel */}
              <div className="hidden md:flex absolute right-0 gap-4">
                <button className="tech-prev w-12 h-12 rounded-full border border-white/30 flex items-center justify-center text-white hover:bg-white/10 transition-colors cursor-pointer disabled:opacity-50">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round"><path d="M19 12H5M12 19l-7-7 7-7" /></svg>
                </button>
                <button className="tech-next w-12 h-12 rounded-full border border-white/30 flex items-center justify-center text-white hover:bg-white/10 transition-colors cursor-pointer disabled:opacity-50">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14M12 5l7 7-7 7" /></svg>
                </button>
              </div>
            </div>

            {/* Carousel */}
            <div className="w-full relative">
              <Swiper
                modules={[Navigation]}
                spaceBetween={24}
                slidesPerView={1.2}
                navigation={{
                  prevEl: '.tech-prev',
                  nextEl: '.tech-next',
                }}
                breakpoints={{
                  640: { slidesPerView: 2.2 },
                  1024: { slidesPerView: 4 }
                }}
                className="w-full pb-8"
              >
                {[
                  { title: "AI-Powered Content Production", image: "/AI_CONTENT_IMG.png" },
                  { title: "AI Video Creation", image: "/AI_VIDEO_CREATION.png" },
                  { title: "Motion Graphics & Multimedia Design", image: "/MOTION_GRAPHICS_IMG.png" },
                  { title: "Creative Technology Innovation", image: "/CREATIVE_TECH_IMG.png" },
                  { title: "Immersive Experiences", image: "/AI_CONTENT_IMG.png" },
                  { title: "Digital Storytelling", image: "/AI_VIDEO_CREATION.png" }
                ].map((item, i) => (
                  <SwiperSlide key={i}>
                    <div className="flex flex-col items-center gap-6 group cursor-pointer">
                      <div className="w-full">
                        <img src={item.image} alt={item.title} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
                        <div className="absolute inset-0 bg-black/20 group-hover:bg-transparent transition-colors"></div>
                      </div>
                      <p className="text-sm text-white/90 font-medium text-center px-2 leading-relaxed">{item.title}</p>
                    </div>
                  </SwiperSlide>
                ))}
              </Swiper>
            </div>
          </div>

          {/* PLATFORMS */}
          <div className="flex flex-col lg:flex-row gap-16 items-center text-white mt-12">
            <div className="flex-1 lg:max-w-md">
              <p className="text-sm font-bold tracking-widest uppercase mb-4 text-white/80">Platforms</p>
              <h2 className="text-4xl md:text-5xl font-bold mb-6 leading-tight">Building Platforms for the Future</h2>
              <p className="text-white/70 leading-relaxed text-lg">
                Beyond content and experiences, we build digital platforms that empower creators, communities and cultural participation.
              </p>
            </div>

            <div className="flex-1 w-full relative">
              <img
                src="/DEYMAKE_IMG.png"
                alt="DeyMake Platform"
                className="w-175 mx-auto object-contain drop-shadow-2xl"
              />
            </div>
          </div>

        </div>
      </div>

      {/* Impact Section */}
      <div className="relative w-full overflow-hidden bg-surface pt-16 pb-32">
        <div className="relative z-10 mx-[10%]  flex flex-col gap-16">

          <div className="flex flex-col text-center items-center text-white max-w-3xl mx-auto">
            <p className="text-sm font-bold tracking-widest uppercase mb-4 text-white/80">Impact</p>
            <h2 className="text-4xl md:text-5xl font-bold mb-6">Creating Value Beyond Content</h2>
            <p className="text-white/70 leading-relaxed text-lg">
              Our work is designed to inspire learning, drive innovation, amplify African voices and create opportunities for communities across Africa and beyond.
            </p>
          </div>

          <div className="flex flex-col w-full">
            <div className="w-full relative flex justify-center lg:justify-between items-center mb-10">
              <div className="hidden   lg:flex flex-1"></div>
              <p className="text-white/80 text-sm font-medium text-center">Areas of Impact</p>
              <div className="hidden lg:flex flex-1 justify-end gap-4">
                <button className="impact-prev w-12 h-12 rounded-full border border-white/30 flex items-center justify-center text-white hover:bg-white/10 transition-colors cursor-pointer disabled:opacity-50">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round"><path d="M19 12H5M12 19l-7-7 7-7" /></svg>
                </button>
                <button className="impact-next w-12 h-12 rounded-full border border-white/30 flex items-center justify-center text-white hover:bg-white/10 transition-colors cursor-pointer disabled:opacity-50">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14M12 5l7 7-7 7" /></svg>
                </button>
              </div>
            </div>
     
            {/* Carousel */}
            <div className="w-full relative">
              <Swiper
                modules={[Navigation]}
                spaceBetween={24}
                slidesPerView={1.2}
                navigation={{
                  prevEl: '.impact-prev',
                  nextEl: '.impact-next',
                }}
                breakpoints={{
                  640: { slidesPerView: 2.2 },
                  1024: { slidesPerView: 4 }
                }}
                className="w-full pb-8"
              >
                {[
                  { title: "Education & Future Skills", image: "/EDUCATION_IMG.png" },
                  { title: "Creative Economy Development", image: "/CREATIVE_ECONOMY_IMG.png" },
                  { title: "Youth Empowerment", image: "/YOUTH_EMPOWERMENT_IMG.png" },
                  { title: "AI Literacy & Innovation", image: "/AI_LITERACY_IMG.png" },
                  { title: "Community Building", image: "/EDUCATION_IMG.png" },
                  { title: "Cultural Preservation", image: "/CREATIVE_ECONOMY_IMG.png" }
                ].map((item, i) => (
                  <SwiperSlide key={i}>
                    <div className="flex flex-col items-center gap-6 group cursor-pointer">
                      <div className="w-full relative overflow-hidden">
                        <img src={item.image} alt={item.title} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
                        <div className="absolute inset-0 bg-black/10 group-hover:bg-transparent transition-colors"></div>
                      </div>
                      <p className="text-sm text-white/90 font-medium text-center px-2">{item.title}</p>
                    </div>
                  </SwiperSlide>
                ))}
              </Swiper>
            </div>
          </div>

        </div>
      </div>

      {/* Partners & Newsletter Sections */}
      <div className='relative bg-surface'>   
          <div className="z-10 absolute top-35 inset-0  pointer-events-none  flex items-center justify-center">
     <svg width="100%" height="100%" viewBox="0 0 1440 1450" fill="none" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="none">
            <path fillRule="evenodd" clipRule="evenodd" d="M1453.96 1391.79C1453.96 1391.79 1195.14 1252.22 918.885 1472.59C642.63 1692.95 576.699 1147.18 364.467 1147.18C152.235 1147.18 36.72 1391.79 36.72 1391.79L-57 396.839C-57 396.839 20.6459 238.911 287.911 38.7463C555.176 -161.418 795.742 479.108 1027.04 479.108C1258.35 479.108 1503 4.95703 1503 4.95703L1453.96 1391.79Z" fill="#44BB3D" fillOpacity="0.3" />
          </svg>

        </div>
        <PartnersSection />
        <NewsroomSection />
        <NewsletterSection />
      </div>


      {/* Let's Build The Future Together Section */}
      <div className="relative w-full overflow-hidden bg-surface py-10">
        <div className="relative z-10 mx-[10%] flex flex-col lg:flex-row items-center gap-16">

          {/* Left Image */}
          <div className="flex-1 w-full">
            <FadeIn>
              <img
                src="/BUILDFUTURE_IMG.png"
                alt="Let's build the future together"
                className="w-full h-auto rounded-3xl drop-shadow-2xl object-cover"
              />
            </FadeIn>
          </div>

          {/* Right Text */}
          <div className="flex-1 text-white">
            <SlideUp delay={0.1}>
              <h2 className="text-4xl md:text-5xl font-bold mb-6 leading-tight">Let's Build The Future Together</h2>
            </SlideUp>
            <SlideUp delay={0.2}>
              <p className="text-white/80 leading-relaxed mb-10 text-[17px] max-w-xl">
                Whether you're looking to create a production, design an experience, build a platform or explore new possibilities through storytelling and technology, we'd love to hear from you.
              </p>
            </SlideUp>

            <SlideUp delay={0.3}>
              <div className="flex flex-col sm:flex-row gap-4">
                <button className="bg-primary text-white font-semibold py-3.5 px-8 rounded-lg hover:bg-primary-hover transition-colors shadow-lg shadow-primary/20">
                  Start a Conversation
                </button>
                <button className="border border-white/30 text-white font-semibold py-3.5 px-8 rounded-lg hover:bg-white/10 transition-colors">
                  Explore Our Work
                </button>
              </div>
            </SlideUp>
          </div>

        </div>
      </div>
    </>
  )
}

export default Home
