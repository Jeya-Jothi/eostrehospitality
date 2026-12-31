"use client";

import {
  motion,
  useReducedMotion,
  type HTMLMotionProps,
} from "motion/react";
import type { ComponentPropsWithRef } from "react";

type RevealProps =
  | ({ as: "article"; delay?: number } & HTMLMotionProps<"article"> &
      Pick<ComponentPropsWithRef<"article">, "ref">)
  | ({ as: "div"; delay?: number } & HTMLMotionProps<"div"> &
      Pick<ComponentPropsWithRef<"div">, "ref">)
  | ({ as: "figure"; delay?: number } & HTMLMotionProps<"figure"> &
      Pick<ComponentPropsWithRef<"figure">, "ref">)
  | ({ as: "form"; delay?: number } & HTMLMotionProps<"form"> &
      Pick<ComponentPropsWithRef<"form">, "ref">)
  | ({ as: "h2"; delay?: number } & HTMLMotionProps<"h2"> &
      Pick<ComponentPropsWithRef<"h2">, "ref">)
  | ({ as: "li"; delay?: number } & HTMLMotionProps<"li"> &
      Pick<ComponentPropsWithRef<"li">, "ref">)
  | ({ as: "nav"; delay?: number } & HTMLMotionProps<"nav"> &
      Pick<ComponentPropsWithRef<"nav">, "ref">)
  | ({ as: "p"; delay?: number } & HTMLMotionProps<"p"> &
      Pick<ComponentPropsWithRef<"p">, "ref">)
  | ({ as: "tbody"; delay?: number } & HTMLMotionProps<"tbody"> &
      Pick<ComponentPropsWithRef<"tbody">, "ref">);

export default function Reveal(props: RevealProps) {
  const shouldReduceMotion = useReducedMotion();
  const { delay = 0, ...elementProps } = props;
  const visible = { opacity: 1, y: 0 };
  const animationProps = {
    initial: shouldReduceMotion ? false : { opacity: 0, y: 18 },
    animate: shouldReduceMotion ? visible : undefined,
    whileInView: visible,
    viewport: { once: true, amount: 0.15 },
    transition: {
      duration: 0.9,
      delay: shouldReduceMotion ? 0 : delay,
      ease: [0.22, 1, 0.36, 1] as const,
    },
  };

  switch (elementProps.as) {
    case "article": {
      const { as, ...props } = elementProps;
      return <motion.article {...props} {...animationProps} />;
    }
    case "div": {
      const { as, ...props } = elementProps;
      return <motion.div {...props} {...animationProps} />;
    }
    case "figure": {
      const { as, ...props } = elementProps;
      return <motion.figure {...props} {...animationProps} />;
    }
    case "form": {
      const { as, ...props } = elementProps;
      return <motion.form {...props} {...animationProps} />;
    }
    case "h2": {
      const { as, ...props } = elementProps;
      return <motion.h2 {...props} {...animationProps} />;
    }
    case "li": {
      const { as, ...props } = elementProps;
      return <motion.li {...props} {...animationProps} />;
    }
    case "nav": {
      const { as, ...props } = elementProps;
      return <motion.nav {...props} {...animationProps} />;
    }
    case "p": {
      const { as, ...props } = elementProps;
      return <motion.p {...props} {...animationProps} />;
    }
    case "tbody": {
      const { as, ...props } = elementProps;
      return <motion.tbody {...props} {...animationProps} />;
    }
  }
}
