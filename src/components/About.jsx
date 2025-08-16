import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/all";

import AnimatedTitle from "./AnimatedTitle";

gsap.registerPlugin(ScrollTrigger);

const aboutData = {
  "intro": "We're a full-service digital creative agency that brings your vision to life through stunning visuals, powerful websites, and compelling content."
};

const About = () => {
  useGSAP(() => {
    const clipAnimation = gsap.timeline({
      scrollTrigger: {
        trigger: "#clip",
        start: "center center",
        end: "+=800 center",
        scrub: 0.5,
        pin: true,
        pinSpacing: true,
      },
    });

    clipAnimation.to(".mask-clip-path", {
      width: "100vw",
      height: "100vh",
      borderRadius: 0,
    });
  });

  return (
    <div id="about" className="min-h-screen w-screen">
      <div className="relative mb-8 mt-36 flex flex-col items-center gap-5">
        <p className="font-general text-sm uppercase md:text-[10px]">
          About Delegme
        </p>

        <AnimatedTitle
          title="We bring your <br /> creative vision <br /> to l<b>i</b>fe"
          containerClass="mt-5 !text-black text-center"
        />

        <div className="about-subtext">
          <p>{aboutData.intro}</p>
          <p className="text-gray-500">
            From photography and videography to web development and content creation—we're your complete digital creative partner.
          </p>
        </div>
      </div>

      <div className="h-dvh w-screen" id="clip">
        <div className="mask-clip-path about-image">
          <video
            src="videos/6662348-uhd_3840_2160_24fps.mp4"
            autoPlay
            loop
            muted
            className="absolute left-0 top-0 size-full object-cover"
          />
        </div>
      </div>
    </div>
  );
};

export default About;
