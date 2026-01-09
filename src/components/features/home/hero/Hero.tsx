"use client";

import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, EffectFade } from "swiper/modules";
import "swiper/css";
import "swiper/css/effect-fade";

import Image from "next/image";
import HeroImage from "@/assets/images/hero/bgImg.jpg";
import HeroImage2 from "@/assets/images/hero/bgImg2.jpg";

const images = [HeroImage, HeroImage2];

const Hero = () => {
    return (
        <section className="relative h-screen w-full overflow-hidden">
            <Swiper
                modules={[Autoplay, EffectFade]}
                effect="fade"
                loop
                speed={800}
                autoplay={{
                    delay: 2000,
                    disableOnInteraction: false,
                }}
                className="h-full"
            >
                {images.map((img, index) => (
                    <SwiperSlide key={index}>
                        <div className="relative h-full w-full overflow-hidden">
                            <Image
                                src={img}
                                alt="Hero background"
                                fill
                                priority={index === 0}
                                className="object-cover animate-zoomIn"
                            />
                        </div>
                    </SwiperSlide>
                ))}
            </Swiper>

            {/* CONTENT */}
            <div className="absolute inset-0 z-10 flex items-center justify-center text-white">
                <h1 className="text-4xl font-bold">Hero Title</h1>
            </div>
        </section>
    );
};

export default Hero;
