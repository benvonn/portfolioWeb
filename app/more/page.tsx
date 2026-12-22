"use client";
import Image from "next/image";
import Terminal from "../resources/terminal";
import AsciiLion from "../resources/ascii/LionAscii";
import { useState, useEffect } from "react";

import jongWreckImg from "../resources/images/jongWreck.png";
import koreanImg from "../resources/images/Korean.png";
import sleepyImg from "../resources/images/sleepy.png";
import Matterhorn from "../resources/images/Matterhorn.png";

const gallery = [
  { text: "If you haven't caught on by now, I love lion dancing. After watching it since I was a kid, I finally joined a team in 2023, and it was easily the best decision I've ever made. Being extremely introverted made adjusting to such a social art form tough, and it definitely drains my battery, but meeting people from all walks of life has made it worth it. I used to get stuck in my head, overthinking every angle and risk, until a quote stuck with me: 'Don't think. Just go.' -A leader of my group", image: sleepyImg, alt: "Sleepy" },
  { text: "Albert Camus is a French philosopher known for several novels and for his essay 'The Myth of Sisyphus.' It's by no means my favorite piece, but the message sticks with me: 'One must imagine Sisyphus happy.' I started training for jongs early last year, hoping to perform during CNY, but unfortunately, my partners have been on and off, through no fault of their own. It doesn't make it any less frustrating to be held back when you put your sweat and soul into something, which is why you have to fall in love with the process, not the result. Pretty generic advice in my opinion, but useful in my case.", image: jongWreckImg, alt: "Jong Wreck" },
  { text: "I recently traveled to Korea. I've always wanted to live in a different country. I was stuck between Vietnam, Korea, Switzerland. I've decided to work towards Korea for various reasons, but Vietnam is very close second, and might as well make it the next stop. I think I just have an endless desire to see new things", image: koreanImg, alt: "Korea" },
  { text: "People often say they 'love' nature and find it peaceful, yet that comfort relies on the illusion that they stand outside the natural order. Viewing themselves as untouchable guests, they mistake the absence of predators for harmony, forgetting that nature only feels serene when nothing is hunting them. In Nepal's mountainous communities, people approach the wild with far more realism. They see mountains as gods rather than trophies to be conquered, and they ask for permission before stepping onto them. This reverence aligns with the work of Australian philosopher Val Plumwood, who criticized 'hyperseparation,' the false divide humans draw between themselves and the rest of the living world. I admire Plumwood because she never ignored the raw capability and danger of the organisms around us, allowing her to appreciate nature honestly. A mountain does not care for you, and it is a privilege to witness its vastness. One day, I hope to witness and truly admire that aspect and ascend the Matterhorn", image: Matterhorn, alt: "Big Mountain Yes-Yes"}
  
];

export default function More() {
  const [current, setCurrent] = useState(0);
  const [displayedText, setDisplayedText] = useState("");

  const active = gallery[current];

  useEffect(() => {
    setDisplayedText("");
    let i = 0;

    const typingInterval = setInterval(() => {
      if (i < active.text.length) {
        setDisplayedText(active.text.slice(0, i + 1));
        i++;
      } else {
        clearInterval(typingInterval);
      }
    }, 40);

    return () => clearInterval(typingInterval);
  }, [current, active.text]);

  const nextBtn = () => {
    setCurrent((prev) => (prev + 1) % gallery.length);
  };

  const prevBtn = () => {
    setCurrent((prev) => (prev - 1 + gallery.length) % gallery.length);
  };

  return (
    <>
      <div className="fixed bottom-0 right-0 -z-10 pointer-events-none opacity-70">
        <AsciiLion />
      </div>
      <div className="flex min-h-screen flex-col items-center justify-center p-4 md:p-8">
        <div
          id="gallery"
          className="nw-panel mx-auto grid min-h-[70vh] w-[85vw] max-w-[1600px] grid-cols-1 overflow-hidden md:grid-cols-2"
        >
          <div className="relative flex min-h-[45vh] items-center justify-center border-b md:min-h-full md:border-b-0 md:border-r">
            <button
              onClick={prevBtn}
              aria-label="Previous slide"
              className="absolute left-4 top-1/2 z-10 -translate-y-1/2 rounded-full bg-black/60 px-3.5 py-2 text-lg text-white hover:bg-black/80"
            >
              ‹
            </button>

            <Image
              src={active.image}
              alt={active.alt}
              fill
              className="object-contain p-4"
              priority
            />

            <button
              onClick={nextBtn}
              aria-label="Next slide"
              className="absolute right-4 top-1/2 z-10 -translate-y-1/2 rounded-full bg-black/60 px-3.5 py-2 text-lg text-white hover:bg-black/80"
            >
              ›
            </button>
          </div>

          <div className="flex flex-col justify-between p-8 text-left">
            <div>
              <p className="mb-4 text-sm opacity-60">
                {current + 1} / {gallery.length}
              </p>
              <p className="text-lg leading-relaxed">
                {displayedText}
                <span className="animate-pulse">█</span>
              </p>
            </div>
          </div>
        </div>
      </div>
      <Terminal />
    </>
  );
}
