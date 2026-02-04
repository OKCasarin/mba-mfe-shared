import { JSX } from "react";
import { Languages, TranslationServiceInterface } from "../service/translationService.types";

export interface TranslationProviderProps {
  messages: { [X: string]: Record<string, string> };
  children: JSX.Element;
}

export interface TranslationContextProps {
  translation: TranslationServiceInterface;
  setLanguage: (language: Languages) => void;
}