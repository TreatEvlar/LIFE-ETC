import React, { useRef, useEffect } from "react";

const Hero = () => {
  const sliderRef = useRef(null);
  const indexRef = useRef(0);

  useEffect(() => {
    const slider = sliderRef.current;

    const scrollOnce = () => {
      if (!slider) return;

      const images = slider.querySelectorAll("img");

      let currentIndex = indexRef.current;
      let nextIndex = (currentIndex + 1) % images.length;

      const nextImage = images[nextIndex];
      const nextPosition = nextImage.offsetLeft;

      slider.scrollTo({
        left: nextPosition,
        behavior: "smooth",
      });

      indexRef.current = nextIndex;
    };

    const interval = setInterval(scrollOnce, 3000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="bg-white w-full">

      <div className="container mx-auto px-4 py-4 flex justify-center items-center flex-col">
        <div className="flex justify-center items-center w-full py-4">
          <div className="bg-black h-0.5 w-1/4 hidden md:block"></div>
          <h2 className="text-black text-lg sm:text-xl md:text-2xl font-semibold px-3 text-center">
            WOMEN'S APPAREL BRAND
          </h2>
          <div className="bg-black h-0.5 w-1/4 hidden md:block"></div>
        </div>

        <div className="w-full py-4">
          <div
            ref={sliderRef}
            className="w-full overflow-hidden flex scroll-smooth snap-x snap-mandatory"
          >
            <img
              src="https://static.wixstatic.com/media/ad420a_8dd6c10bf55547e78d0d9ba1e5bb5256~mv2_d_5184_3497_s_4_2.jpg/v1/fill/w_1408,h_758,al_c,q_85,usm_0.66_1.00_0.01,enc_avif,quality_auto/ad420a_8dd6c10bf55547e78d0d9ba1e5bb5256~mv2_d_5184_3497_s_4_2.jpg"
              className="min-w-full snap-start object-cover h-[200px] sm:h-[300px] md:h-[500px] lg:h-[550px] rounded"
              alt="Hero 1"
            />

            <img
              src="https://static.wixstatic.com/media/84770f_b8a2d0fcac104f88a14d95f999540efb~mv2.jpg/v1/fill/w_979,h_527,al_c,q_85,enc_avif,quality_auto/84770f_b8a2d0fcac104f88a14d95f999540efb~mv2.jpg"
              className="min-w-full snap-start object-cover h-[200px] sm:h-[300px] md:h-[500px] lg:h-[550px] rounded"
              alt="Hero 2"
            />

            <img
              src="https://static.wixstatic.com/media/ad420a_f1c5200130ab46cea2eee44c629824a0~mv2.jpg/v1/fill/w_1000,h_538,al_c,q_85,enc_avif,quality_auto/ad420a_f1c5200130ab46cea2eee44c629824a0~mv2.jpg"
              className="min-w-full snap-start object-cover h-[200px] sm:h-[300px] md:h-[500px] lg:h-[550px] rounded"
              alt="Hero 3"
            />

            <img
              src="https://static.wixstatic.com/media/ad420a_a6fde3feab894f6cae6bf59d119fc863~mv2.jpg/v1/fill/w_1355,h_729,al_c,q_85,enc_avif,quality_auto/ad420a_a6fde3feab894f6cae6bf59d119fc863~mv2.jpg"
              className="min-w-full snap-start object-cover h-[200px] sm:h-[300px] md:h-[500px] lg:h-[550px] rounded"
              alt="Hero 4"
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Hero;
