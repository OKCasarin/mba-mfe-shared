import { JSX } from "react";

export interface CardProps {
  title: string;
  subtitle?: string;
  width?: string;
  children: JSX.Element;
}