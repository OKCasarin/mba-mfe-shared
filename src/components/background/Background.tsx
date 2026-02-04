import BackgroundStyled from "./Background.styles";
import { BackgroundProps } from "./Background.types";

const IMAGE_URL = 'https://cdn.pixabay.com/photo/2015/01/16/15/00/jungle-601542_1280.jpg';

export function Background({ children }: BackgroundProps) {
  return (
    <BackgroundStyled.container style={{ backgroundImage: `url(${IMAGE_URL})`}}>
      {children}
    </BackgroundStyled.container>
  )
}