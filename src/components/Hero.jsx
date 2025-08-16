import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/all";
import { TiLocationArrow } from "react-icons/ti";
import { useEffect, useRef, useState } from "react";

import Button from "./Button";
import VideoPreview from "./VideoPreview";

gsap.registerPlugin(ScrollTrigger);

const brandData = {
  "siteName": "Delegme",
  "tagline": "Full-service digital creative agency.",
  "subcopy": "From concept to execution—we handle photography, videography, web development, content creation, branding, and everything digital your business needs.",
  "primaryCTA": "Start Your Project",
  "secondaryCTA": "View Our Portfolio",
  "trust": [
    "End-to-end creative solutions",
    "In-house production team", 
    "Results-driven approach"
  ]
};

const Hero = () => {
  const [currentIndex, setCurrentIndex] = useState(1);
  const [hasClicked, setHasClicked] = useState(false);

  const [loading, setLoading] = useState(true);
  const [loadedVideos, setLoadedVideos] = useState(0);

  const totalVideos = 4;
  const nextVdRef = useRef(null);

  const handleVideoLoad = () => {
    setLoadedVideos((prev) => prev + 1);
  };

  useEffect(() => {
    if (loadedVideos === totalVideos - 1) {
      setLoading(false);
    }
  }, [loadedVideos]);

  const handleMiniVdClick = () => {
    setHasClicked(true);

    setCurrentIndex((prevIndex) => (prevIndex % totalVideos) + 1);
  };

  useGSAP(
    () => {
      if (hasClicked) {
        gsap.set("#next-video", { visibility: "visible" });
        gsap.to("#next-video", {
          transformOrigin: "center center",
          scale: 1,
          width: "100%",
          height: "100%",
          duration: 1,
          ease: "power1.inOut",
          onStart: () => nextVdRef.current.play(),
        });
        gsap.from("#current-video", {
          transformOrigin: "center center",
          scale: 0,
          duration: 1.5,
          ease: "power1.inOut",
        });
      }
    },
    {
      dependencies: [currentIndex],
      revertOnUpdate: true,
    }
  );

  useGSAP(() => {
    gsap.set("#video-frame", {
      clipPath: "polygon(14% 0, 72% 0, 88% 90%, 0 95%)",
      borderRadius: "0% 0% 40% 10%",
    });
    gsap.from("#video-frame", {
      clipPath: "polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)",
      borderRadius: "0% 0% 0% 0%",
      ease: "power1.inOut",
      scrollTrigger: {
        trigger: "#video-frame",
        start: "center center",
        end: "bottom center",
        scrub: true,
      },
    });
  });

  const videoFiles = [
    "videos/19132937-uhd_3840_2160_30fps.mp4",
    "videos/5086601-uhd_3840_2160_30fps.mp4", 
    "videos/5086594-hd_1280_720_30fps.mp4",
    "videos/14175507_3840_2160_30fps.mp4"
  ];

  const getVideoSrc = (index) => videoFiles[(index - 1) % videoFiles.length];

  return (
    <div className="relative h-dvh w-screen overflow-x-hidden">
      {loading && (
        <div className="flex-center absolute z-[100] h-dvh w-screen overflow-hidden bg-violet-50">
          {/* https://uiverse.io/G4b413l/tidy-walrus-92 */}
          <div className="three-body">
            <div className="three-body__dot"></div>
            <div className="three-body__dot"></div>
            <div className="three-body__dot"></div>
          </div>
        </div>
      )}

      <div
        id="video-frame"
        className="relative z-10 h-dvh w-screen overflow-hidden rounded-lg bg-blue-75"
      >
        <div>
          <div className="mask-clip-path absolute-center absolute z-50 size-64 cursor-pointer overflow-hidden rounded-lg">
            <VideoPreview>
              <div
                onClick={handleMiniVdClick}
                className="origin-center scale-50 opacity-0 transition-all duration-500 ease-in hover:scale-100 hover:opacity-100"
              >
                <video
                  ref={nextVdRef}
                  src={getVideoSrc((currentIndex % totalVideos) + 1)}
                  loop
                  muted
                  id="current-video"
                  className="size-64 origin-center scale-150 object-cover object-center"
                  onLoadedData={handleVideoLoad}
                />
              </div>
            </VideoPreview>
          </div>

          <video
            ref={nextVdRef}
            src={getVideoSrc(currentIndex)}
            loop
            muted
            id="next-video"
            className="absolute-center invisible absolute z-20 size-64 object-cover object-center"
            onLoadedData={handleVideoLoad}
          />
          <video
            src={getVideoSrc(
              currentIndex === totalVideos - 1 ? 1 : currentIndex
            )}
            autoPlay
            loop
            muted
            className="absolute left-0 top-0 size-full object-cover object-center"
            onLoadedData={handleVideoLoad}
          />
        </div>

        <div className="absolute left-0 top-0 z-40 size-full bg-black/30">
          <div className="flex h-full items-center px-5 sm:px-10">
            <div className="max-w-4xl text-white">
              <h1 className="special-font hero-heading mb-6">
                {brandData.tagline.split(' ').map((word, index) => (
                  <span key={index} className="inline-block mr-4">
                    {word === 'agency.' ? <>ag<b>e</b>ncy.</> : word}
                  </span>
                ))}
              </h1>

              <p className="mb-8 max-w-lg font-robert-regular text-lg text-blue-50">
                {brandData.subcopy}
              </p>

              <div className="flex flex-col gap-4 sm:flex-row sm:gap-6">
                <Button
                  id="primary-cta"
                  title={brandData.primaryCTA}
                  leftIcon={<TiLocationArrow />}
                  containerClass="bg-yellow-300 text-black hover:bg-yellow-400 flex-center gap-2"
                />
                
                <Button
                  id="secondary-cta"
                  title={brandData.secondaryCTA}
                  containerClass="bg-transparent border-2 border-white text-white hover:bg-white hover:text-black flex-center gap-2"
                />
              </div>

              {/* Trust indicators */}
              <div className="mt-12 flex flex-wrap gap-6 text-sm text-blue-50">
                {brandData.trust.map((item, index) => (
                  <div key={index} className="flex items-center gap-2">
                    <div className="h-2 w-2 rounded-full bg-yellow-300"></div>
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Decorative text */}
      <h1 className="special-font hero-heading absolute bottom-5 right-5 text-black opacity-10">
        DELEG<b>M</b>E
      </h1>
    </div>
  );
};

export default Hero;
