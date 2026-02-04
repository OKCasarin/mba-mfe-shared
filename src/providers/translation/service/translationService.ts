import { createIntl, defineMessage, IntlShape, MessageDescriptor } from "react-intl";
import { Languages, Messages, TranslationServiceInterface } from "./translationService.types";

export class TranslationService implements TranslationServiceInterface {
  private readonly messages: Messages;
  private readonly language: Languages;
  private readonly mapProviders: Map<Languages, IntlShape> = new Map();

  constructor(messages: Messages, language?: Languages) {
    this.messages = messages;
    this.language =  language ?? Languages.EN;
  }

  public formatMessage(descriptor: MessageDescriptor) {
    const provider = this.getProvider();

    return provider.formatMessage(descriptor);
  }

  public getProvider(): IntlShape {
    const language = this.language;
    if (this.mapProviders.has(language)) {
      return this.mapProviders.get(language) as IntlShape;
    }

    const messageMap = this.messages[language];
    const provider = createIntl({
      locale: language,
      messages: defineMessage(messageMap)
    });

    this.mapProviders.set(language, provider);
    return provider;
  }

  public getCurrentLanguage() {
    return this.language;
  }
}