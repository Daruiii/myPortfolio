"use client";

import { ReactNode } from "react";

interface MotionWrapperProps {
  children: ReactNode;
  from?: "left" | "right";
  className?: string;
}

export const MotionWrapper = ({ children, className }: MotionWrapperProps) => {
  return <div className={className}>{children}</div>;
};
