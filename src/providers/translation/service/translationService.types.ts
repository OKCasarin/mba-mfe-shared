import { IntlShape, MessageDescriptor } from "react-intl"

export interface TranslationServiceInterface {
  formatMessage: (descriptor: MessageDescriptor) => string;
  getProvider: () => IntlShape;
  getCurrentLanguage: () => Languages;
}

export interface Messages {
  [x: string]: Record<string, string>
}

export enum Languages {
  ES = 'ES',
  EN = 'EN',
  PT = 'PT',
}