import { useState, useRef } from "react";
import { TiLocationArrow } from "react-icons/ti";

const servicesData = [
  {
    "title": "Photography & Videography",
    "description": "Professional photo and video production for all your creative needs—from product shoots to brand storytelling.",
    "bullets": [
      "Commercial photography & product shoots",
      "Brand video production & storytelling",
      "Event coverage & documentation",
      "Drone photography & aerial footage"
    ],
    "iconKey": "camera",
    "featured": true
  },
  {
    "title": "Web Design & Development",
    "description": "Custom websites that look stunning and perform flawlessly across all devices and platforms.",
    "bullets": [
      "Custom website design & development",
      "E-commerce platform setup",
      "Mobile-responsive design",
      "Performance optimization & SEO"
    ],
    "iconKey": "web"
  },
  {
    "title": "Content Writing & Strategy",
    "description": "Compelling copy and content strategy that engages your audience and drives conversions.",
    "bullets": [
      "Website copy & blog content",
      "Social media content creation",
      "Email marketing campaigns",
      "Brand messaging & tone of voice"
    ],
    "iconKey": "content"
  },
  {
    "title": "Brand Identity & Design",
    "description": "Complete brand identity systems that make your business memorable and professional.",
    "bullets": [
      "Logo design & brand identity",
      "Brand guidelines & style guides",
      "Marketing collateral design",
      "Packaging & print design"
    ],
    "iconKey": "design"
  },
  {
    "title": "Social Media Management",
    "description": "Full-service social media management that builds communities and drives engagement.",
    "bullets": [
      "Content planning & scheduling",
      "Community management & engagement",
      "Social media advertising",
      "Analytics & performance reporting"
    ],
    "iconKey": "social"
  }
];

export const BentoTilt = ({ children, className = "" }) => {
  const [transformStyle, setTransformStyle] = useState("");
  const itemRef = useRef(null);

  const handleMouseMove = (event) => {
    if (!itemRef.current) return;

    const { left, top, width, height } =
      itemRef.current.getBoundingClientRect();

    const relativeX = (event.clientX - left) / width;
    const relativeY = (event.clientY - top) / height;

    const tiltX = (relativeY - 0.5) * 5;
    const tiltY = (relativeX - 0.5) * -5;

    const newTransform = `perspective(700px) rotateX(${tiltX}deg) rotateY(${tiltY}deg) scale3d(.95, .95, .95)`;
    setTransformStyle(newTransform);
  };

  const handleMouseLeave = () => {
    setTransformStyle("");
  };

  return (
    <div
      ref={itemRef}
      className={className}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{ transform: transformStyle }}
    >
      {children}
    </div>
  );
};

export const ServiceCard = ({ service, videoSrc, featured = false }) => {
  const [cursorPosition, setCursorPosition] = useState({ x: 0, y: 0 });
  const [hoverOpacity, setHoverOpacity] = useState(0);
  const hoverButtonRef = useRef(null);

  const handleMouseMove = (event) => {
    if (!hoverButtonRef.current) return;
    const rect = hoverButtonRef.current.getBoundingClientRect();

    setCursorPosition({
      x: event.clientX - rect.left,
      y: event.clientY - rect.top,
    });
  };

  const handleMouseEnter = () => setHoverOpacity(1);
  const handleMouseLeave = () => setHoverOpacity(0);

  return (
    <div className="relative size-full">
      {videoSrc ? (
        <video
          src={videoSrc}
          loop
          muted
          autoPlay
          className="absolute left-0 top-0 size-full object-cover object-center"
        />
      ) : (
        <div className={`absolute left-0 top-0 size-full ${
          featured 
            ? 'bg-gradient-to-br from-violet-300 to-blue-400' 
            : 'bg-gradient-to-br from-blue-100 to-violet-100'
        }`}></div>
      )}
      
      {/* Premium overlay for better text visibility */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent"></div>
      
      <div className="relative z-10 flex size-full flex-col justify-between p-6">
        <div>
          <h1 className="bento-title special-font mb-4 text-white drop-shadow-lg">{service.title}</h1>
          <p className="mb-6 text-sm md:text-base text-white/95 drop-shadow-md leading-relaxed">
            {service.description}
          </p>
          <ul className="space-y-2 text-xs md:text-sm text-white/90">
            {service.bullets.slice(0, 3).map((bullet, index) => (
              <li key={index} className="flex items-start">
                <span className="mr-3 mt-1.5 h-1.5 w-1.5 rounded-full bg-yellow-300 flex-shrink-0"></span>
                <span className="drop-shadow-sm">{bullet}</span>
              </li>
            ))}
          </ul>
        </div>

        <div
          ref={hoverButtonRef}
          onMouseMove={handleMouseMove}
          onMouseEnter={handleMouseEnter}
          onMouseLeave={handleMouseLeave}
          className="relative flex w-fit cursor-pointer items-center gap-2 overflow-hidden rounded-full bg-white/10 backdrop-blur-md border border-white/20 px-5 py-3 text-xs uppercase text-white font-medium transition-all hover:bg-white/20"
        >
          {/* Premium radial gradient hover effect */}
          <div
            className="pointer-events-none absolute -inset-px opacity-0 transition duration-300 rounded-full"
            style={{
              opacity: hoverOpacity,
              background: `radial-gradient(100px circle at ${cursorPosition.x}px ${cursorPosition.y}px, rgba(255,255,255,0.4), transparent)`,
            }}
          />
          <TiLocationArrow className="relative z-20" />
          <p className="relative z-20">Learn More</p>
        </div>
      </div>
    </div>
  );
};

const Features = () => {
  // Map your videos to services
  const videoFiles = [
    "videos/19132937-uhd_3840_2160_30fps.mp4",
    "videos/5086601-uhd_3840_2160_30fps.mp4", 
    "videos/5086594-hd_1280_720_30fps.mp4",
    "videos/14175507_3840_2160_30fps.mp4"
  ];

  return (
    <section id="services" className="bg-black pb-52">
      <div className="container mx-auto px-3 md:px-10">
        <div className="px-5 py-32">
          <p className="font-circular-web text-lg text-blue-50">
            Full-Service Creative Agency
          </p>
          <p className="max-w-md font-circular-web text-lg text-blue-50 opacity-50">
            From photography and videography to web development and content creation—we handle every aspect of your digital creative needs under one roof.
          </p>
        </div>

        {/* Featured Service */}
        <BentoTilt className="border-hsla relative mb-7 h-96 w-full overflow-hidden rounded-md md:h-[65vh]">
          <ServiceCard 
            service={servicesData[0]} 
            videoSrc={videoFiles[0]}
            featured={true} 
          />
        </BentoTilt>

        {/* Services Grid */}
        <div className="grid h-[135vh] w-full grid-cols-2 grid-rows-3 gap-7">
          <BentoTilt className="bento-tilt_1 row-span-1 md:col-span-1 md:row-span-2">
            <ServiceCard 
              service={servicesData[1]} 
              videoSrc={videoFiles[1]}
            />
          </BentoTilt>

          <BentoTilt className="bento-tilt_1 row-span-1 ms-32 md:col-span-1 md:ms-0">
            <ServiceCard 
              service={servicesData[2]}
              videoSrc={videoFiles[2]}
            />
          </BentoTilt>

          <BentoTilt className="bento-tilt_1 me-14 md:col-span-1 md:me-0">
            <ServiceCard 
              service={servicesData[3]}
              videoSrc={videoFiles[3]}
            />
          </BentoTilt>

          <BentoTilt className="bento-tilt_2">
            <div className="flex size-full flex-col justify-between bg-yellow-300 p-5 text-black">
              <h1 className="bento-title special-font max-w-64">
                M<b>o</b>re services <br /> av<b>a</b>ilable
              </h1>
              <TiLocationArrow className="m-5 scale-[5] self-end" />
            </div>
          </BentoTilt>

          <BentoTilt className="bento-tilt_2">
            <ServiceCard service={servicesData[4]} />
          </BentoTilt>
        </div>
      </div>
    </section>
  );
};

export default Features;
