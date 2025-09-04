export const scrollToSection = (sectionId: string, offset = 80) => {
  const element = document.getElementById(sectionId)
  if (element) {
    const elementPosition = element.offsetTop - offset
    window.scrollTo({
      top: elementPosition,
      behavior: "smooth",
    })
  }
}

export const isElementInViewport = (element: Element, threshold = 0.5) => {
  const rect = element.getBoundingClientRect()
  const windowHeight = window.innerHeight || document.documentElement.clientHeight

  return rect.top <= windowHeight * (1 - threshold) && rect.bottom >= windowHeight * threshold
}
