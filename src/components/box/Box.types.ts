import { JSX } from "react";

export interface BoxProps {
  children: JSX.Element;
  height?: number | string;
  style?: { [key: string]: string};
}