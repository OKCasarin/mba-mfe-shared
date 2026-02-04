import BoxStyled from "./Box.styles";
import { BoxProps } from "./Box.types";

export function Box({ children, height, style }: BoxProps) {
  return (
    <BoxStyled.container style={{ maxHeight: height ?? '100%', ...style }}>
      {children}
    </BoxStyled.container>
  )
}