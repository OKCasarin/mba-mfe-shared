import React, { JSX, useEffect } from "react";
import { TranslationContextProps } from "./TranslationProvider.types";
import { TranslationService } from "../service/translationService";
import { Languages, TranslationServiceInterface } from "../service/translationService.types";
import { RawIntlProvider } from "react-intl";
import { eventService } from "../../../okc-shared";
import { localStorageService } from "../../../services/localStorageService";

interface TranslationProviderProps {
  messages: { [x: string]: Record<string, string> },
  children: JSX.Element,
}

export const TranslationContext = React.createContext<TranslationContextProps>({} as TranslationContextProps);
export const useTranslationContext = () => React.useContext(TranslationContext);

export function TranslationProvider({ messages, children }: TranslationProviderProps) {
  const { getItem, setItem } = localStorageService();
  const initialLanguage = getItem('language');

  const [translationService, setTranslationService] = React.useState<TranslationServiceInterface>(
    new TranslationService(messages, initialLanguage as Languages)
  );

  const provider = translationService.getProvider();
  const language = translationService.getCurrentLanguage();

  const { listenEvent } = eventService();
  

  const setLanguage = (language: Languages) => {
    const translationInstance = new TranslationService(messages, language);
    setTranslationService(translationInstance);
    setItem('language', language);
  }

  const contextValue = React.useMemo(() => ({ translation: translationService, setLanguage }), [translationService]);

  useEffect(() => {
    listenEvent('setLanguage', (data) => {
      setLanguage(data.detail.language);
    });
  }, []);
  
  return (
    <TranslationContext.Provider value={contextValue} key={language}>
      {<RawIntlProvider value={provider} key={language}>
        {children}
      </RawIntlProvider>}
    </TranslationContext.Provider>
  )
}