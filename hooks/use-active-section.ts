// "use client"

// import { useState, useEffect } from "react"

// export function useActiveSection() {
//   const [activeSection, setActiveSection] = useState("")

//   useEffect(() => {
//     const sections = document.querySelectorAll("section[id]")

//     const observer = new IntersectionObserver(
//       (entries) => {
//         entries.forEach((entry) => {
//           if (entry.isIntersecting) {
//             setActiveSection(entry.target.id)
//           }
//         })
//       },
//       {
//         rootMargin: "-20% 0px -80% 0px", // Trigger when section is 20% from top
//         threshold: 0.1,
//       },
//     )

//     sections.forEach((section) => observer.observe(section))

//     return () => {
//       sections.forEach((section) => observer.unobserve(section))
//     }
//   }, [])

//   return activeSection
// }

"use client";

import { useState, useEffect, useCallback } from "react";

export function useActiveSection(sectionIds: string[], offset = 100) {
  const [activeSection, setActiveSection] = useState<string>("");

  const updateActiveSection = useCallback(() => {
    const scrollPosition = window.scrollY + offset;

    // Find the current section based on scroll position
    for (let i = sectionIds.length - 1; i >= 0; i--) {
      const sectionId = sectionIds[i];
      const element = document.getElementById(sectionId.replace("#", ""));

      if (element) {
        const { offsetTop, offsetHeight } = element;

        // Check if we're in this section
        if (
          scrollPosition >= offsetTop &&
          scrollPosition < offsetTop + offsetHeight
        ) {
          setActiveSection(sectionId);
          return;
        }
      }
    }

    // If we're at the very top, set the first section as active
    if (window.scrollY < 100) {
      setActiveSection(sectionIds[0]);
    }
  }, [sectionIds, offset]);

  useEffect(() => {
    // Set initial active section
    updateActiveSection();

    // Throttled scroll handler for better performance
    let ticking = false;
    const handleScroll = () => {
      if (!ticking) {
        requestAnimationFrame(() => {
          updateActiveSection();
          ticking = false;
        });
        ticking = true;
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("resize", updateActiveSection);

    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", updateActiveSection);
    };
  }, [updateActiveSection]);

  const setActiveSectionManually = useCallback((sectionId: string) => {
    setActiveSection(sectionId);
  }, []);

  return { activeSection, setActiveSectionManually };
}
