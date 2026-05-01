import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import ScrollTrigger from "gsap/ScrollTrigger";
import "./Section27.css";

gsap.registerPlugin(ScrollTrigger);

const bgCardImg = "https://d3o31au25zfcly.cloudfront.net/newfileadmin/usp/xpad-30e/pc/sec27/pc/sec27-bg-card-pc.webp";

const slides = [
  {
    id: 1,
    title: "Gratis, Case Pelindung",
    text: "Sudah termasuk paket pembelian, melindungimu dari goresan dan benturan tak terduga. [12]",
    img: "https://d3o31au25zfcly.cloudfront.net/newfileadmin/usp/xpad-30e/pc/sec27/pc/sec27-image-1-swiper-pc.webp",
    shadow: null,
  },
  {
    id: 2,
    title: "Pilihan Cerdas, Keyboard Fungsional",
    text: "Baik di kelas maupun di luar ruangan, XPAD 30E dengan keyboard siap jadi partner terbaik untuk produktivitasmu. [13]",
    img: "https://d3o31au25zfcly.cloudfront.net/newfileadmin/usp/xpad-30e/pc/sec27/pc/sec27-image-2-swiper-pc-v2.webp",
    shadow: "https://d3o31au25zfcly.cloudfront.net/newfileadmin/usp/xpad-30e/pc/sec27/pc/sec27-image-2-swiper-pc-shadow-v2.webp",
  },
];

export default function Section27() {
  const sectionRef = useRef(null);
  const wrapperRef = useRef(null);
  const slideRefs = useRef([]);
  const dotsRef = useRef([]);

  useEffect(() => {
    let ctx = gsap.context(() => {
      const slidesElements = slideRefs.current;
      
      // Horizontal Scroll Animation
      const horizontalTween = gsap.to(wrapperRef.current, {
        xPercent: -50, 
        ease: "none",
        scrollTrigger: {
          trigger: sectionRef.current,
          pin: true,
          scrub: 0.5,
          end: "+=150",
          snap: {
            snapTo: 1, 
            duration: 0.4,
            ease: "power2.inOut"
          },
          onUpdate: (self) => {
            // Update custom pagination dots via DOM to avoid React re-renders
            const newIndex = self.progress < 0.5 ? 0 : 1;
            dotsRef.current.forEach((dot, i) => {
              if (dot) {
                if (i === newIndex) dot.classList.add("active");
                else dot.classList.remove("active");
              }
            });
          }
        }
      });

      // Internal Entrance Animations for each slide
      slidesElements.forEach((slide, i) => {
        // Initial hidden state
        gsap.set(slide.querySelector(".title"), { opacity: 0, y: 40 });
        gsap.set(slide.querySelector(".text"), { opacity: 0, y: 30 });
        gsap.set(slide.querySelectorAll(".product-img, .shadow-img"), { opacity: 0, scale: 0.95, y: 50 });
        gsap.set(slide.querySelector(".bg-card"), { opacity: 0, scale: 0.8 });

        // Animation sequence
        const playAnimation = () => {
          const tl = gsap.timeline();
          tl.to(slide.querySelector(".bg-card"), { opacity: 1, scale: 1, duration: 0.8, ease: "power3.out" })
            .to(slide.querySelectorAll(".product-img, .shadow-img"), { opacity: 1, scale: 1, y: 0, duration: 0.8, ease: "power3.out" }, "-=0.6")
            .to(slide.querySelector(".title"), { opacity: 1, y: 0, duration: 0.6, ease: "power3.out" }, "-=0.6")
            .to(slide.querySelector(".text"), { opacity: 1, y: 0, duration: 0.6, ease: "power3.out" }, "-=0.4");
        };

        if (i === 0) {
          // Trigger first slide directly when section comes into view
          ScrollTrigger.create({
            trigger: sectionRef.current,
            start: "top 60%", 
            onEnter: () => {
              if (gsap.getProperty(slide.querySelector(".bg-card"), "opacity") === 0) {
                playAnimation();
              }
            }
          });
        } else {
          // Trigger other slides via containerAnimation
          ScrollTrigger.create({
            trigger: slide,
            containerAnimation: horizontalTween,
            start: "left center", 
            onEnter: playAnimation,
            onLeaveBack: () => {
              gsap.set(slide.querySelector(".title"), { opacity: 0, y: 40 });
              gsap.set(slide.querySelector(".text"), { opacity: 0, y: 30 });
              gsap.set(slide.querySelectorAll(".product-img, .shadow-img"), { opacity: 0, scale: 0.95, y: 50 });
              gsap.set(slide.querySelector(".bg-card"), { opacity: 0, scale: 0.8 });
            }
          });
        }
      });
      
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <div className="section27" ref={sectionRef}>
      <div className="slider-wrapper" ref={wrapperRef}>
        {slides.map((s, i) => (
          <div className="slide" key={s.id} ref={(el) => (slideRefs.current[i] = el)}>
            <div className="slide-content">
              <h2 className="title">{s.title}</h2>
              <p className="text">{s.text}</p>
            </div>
            <div className="slide-image-container">
              <img src={bgCardImg} alt="Background Card" className="bg-card" />
              {s.shadow && <img src={s.shadow} alt="Shadow" className="shadow-img" />}
              <img src={s.img} alt={s.title} className="product-img" />
            </div>
          </div>
        ))}
      </div>
      
      <div className="custom-pagination">
        {slides.map((_, i) => (
          <div key={i} ref={(el) => (dotsRef.current[i] = el)} className={`dot ${i === 0 ? "active" : ""}`}></div>
        ))}
      </div>
    </div>
  );
}
