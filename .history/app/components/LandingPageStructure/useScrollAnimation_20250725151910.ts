"use client";

import { useInView, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

export const useScrollAnimation = (threshold = 0.1) => {
  const ref = useRef(null);
  const isInView = useInView(ref, {
    once: true,
    amount: threshold,
    margin: "-100px 0px -100px 0px",
  });

  return { ref, isInView };
};

export const useScrollProgressAnimation = () => {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  // Transform values for dynamic animations
  const scale = useTransform(scrollYProgress, [0, 0.5, 1], [0.8, 1.2, 1]);
  const opacity = useTransform(scrollYProgress, [0, 0.3, 0.7, 1], [0, 1, 1, 0]);
  const y = useTransform(scrollYProgress, [0, 0.5, 1], [100, 0, -100]);
  const rotateX = useTransform(scrollYProgress, [0, 0.5, 1], [15, 0, -15]);
  const rotateY = useTransform(scrollYProgress, [0, 0.5, 1], [-15, 0, 15]);
  const blur = useTransform(scrollYProgress, [0, 0.3, 0.7, 1], [10, 0, 0, 10]);

  // Staggered animations for multiple elements
  const element1Opacity = useTransform(
    scrollYProgress,
    [0.1, 0.3, 0.5],
    [0, 1, 1]
  );
  const element2Opacity = useTransform(
    scrollYProgress,
    [0.2, 0.4, 0.6],
    [0, 1, 1]
  );
  const element3Opacity = useTransform(
    scrollYProgress,
    [0.3, 0.5, 0.7],
    [0, 1, 1]
  );
  const element4Opacity = useTransform(
    scrollYProgress,
    [0.4, 0.6, 0.8],
    [0, 1, 1]
  );
  const element5Opacity = useTransform(
    scrollYProgress,
    [0.5, 0.7, 0.9],
    [0, 1, 1]
  );
  const element6Opacity = useTransform(
    scrollYProgress,
    [0.6, 0.8, 1],
    [0, 1, 1]
  );

  // Position transforms for staggered elements
  const element1Y = useTransform(scrollYProgress, [0.1, 0.3], [50, 0]);
  const element2Y = useTransform(scrollYProgress, [0.2, 0.4], [50, 0]);
  const element3Y = useTransform(scrollYProgress, [0.3, 0.5], [50, 0]);
  const element4Y = useTransform(scrollYProgress, [0.4, 0.6], [50, 0]);
  const element5Y = useTransform(scrollYProgress, [0.5, 0.7], [50, 0]);
  const element6Y = useTransform(scrollYProgress, [0.6, 0.8], [50, 0]);

  // Scale transforms for staggered elements
  const element1Scale = useTransform(scrollYProgress, [0.1, 0.3], [0.8, 1]);
  const element2Scale = useTransform(scrollYProgress, [0.2, 0.4], [0.8, 1]);
  const element3Scale = useTransform(scrollYProgress, [0.3, 0.5], [0.8, 1]);
  const element4Scale = useTransform(scrollYProgress, [0.4, 0.6], [0.8, 1]);
  const element5Scale = useTransform(scrollYProgress, [0.5, 0.7], [0.8, 1]);
  const element6Scale = useTransform(scrollYProgress, [0.6, 0.8], [0.8, 1]);

  // Text animations
  const titleOpacity = useTransform(
    scrollYProgress,
    [0, 0.2, 0.8, 1],
    [0, 1, 1, 0]
  );
  const titleY = useTransform(scrollYProgress, [0, 0.2], [100, 0]);
  const titleScale = useTransform(scrollYProgress, [0, 0.2], [0.8, 1]);

  const subtitleOpacity = useTransform(
    scrollYProgress,
    [0.1, 0.3, 0.7, 0.9],
    [0, 1, 1, 0]
  );
  const subtitleY = useTransform(scrollYProgress, [0.1, 0.3], [50, 0]);

  return {
    ref,
    scrollYProgress,
    scale,
    opacity,
    y,
    rotateX,
    rotateY,
    blur,
    element1Opacity,
    element2Opacity,
    element3Opacity,
    element4Opacity,
    element5Opacity,
    element6Opacity,
    element1Y,
    element2Y,
    element3Y,
    element4Y,
    element5Y,
    element6Y,
    element1Scale,
    element2Scale,
    element3Scale,
    element4Scale,
    element5Scale,
    element6Scale,
    titleOpacity,
    titleY,
    titleScale,
    subtitleOpacity,
    subtitleY,
  };
};

export const scrollVariants = {
  hidden: {
    opacity: 0,
    y: 50,
    scale: 0.95,
  },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      duration: 0.6,
      ease: [0.25, 0.46, 0.45, 0.94],
    },
  },
};

export const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2,
      delayChildren: 0.1,
    },
  },
};

export const slideUpVariants = {
  hidden: {
    opacity: 0,
    y: 100,
    rotateX: -15,
  },
  visible: {
    opacity: 1,
    y: 0,
    rotateX: 0,
    transition: {
      duration: 0.8,
      ease: [0.25, 0.46, 0.45, 0.94],
    },
  },
};

export const scaleVariants = {
  hidden: {
    opacity: 0,
    scale: 0.8,
    rotateY: -15,
  },
  visible: {
    opacity: 1,
    scale: 1,
    rotateY: 0,
    transition: {
      duration: 0.7,
      ease: [0.25, 0.46, 0.45, 0.94],
    },
  },
};

export const fadeInVariants = {
  hidden: {
    opacity: 0,
    filter: "blur(10px)",
  },
  visible: {
    opacity: 1,
    filter: "blur(0px)",
    transition: {
      duration: 0.9,
      ease: [0.25, 0.46, 0.45, 0.94],
    },
  },
};

export const slideInFromLeft = {
  hidden: {
    opacity: 0,
    x: -100,
    skewX: -10,
  },
  visible: {
    opacity: 1,
    x: 0,
    skewX: 0,
    transition: {
      duration: 0.8,
      ease: [0.25, 0.46, 0.45, 0.94],
    },
  },
};

export const slideInFromRight = {
  hidden: {
    opacity: 0,
    x: 100,
    skewX: 10,
  },
  visible: {
    opacity: 1,
    x: 0,
    skewX: 0,
    transition: {
      duration: 0.8,
      ease: [0.25, 0.46, 0.45, 0.94],
    },
  },
};
