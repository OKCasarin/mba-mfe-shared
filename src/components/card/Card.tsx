import CardStyled from "./Card.styles";
import { CardProps } from "./Card.types";

export function Card({ children, title, width }: CardProps) {
  return (
    <CardStyled.container style={width ? { width } : undefined}>
      <CardStyled.title>{title}</CardStyled.title>
      {children}
    </CardStyled.container>
  );
}