export type Language = 'ru' | 'en';

export interface Translations {
  [key: string]: {
    [lang in Language]: string;
  };
}

export interface NestedTranslations {
    [key: string]: string | NestedTranslations;
}

// Fix: Mapped types cannot be declared in an interface. Changed 'interface' to 'type'.
export type FullTranslations = {
    [lang in Language]: NestedTranslations;
};
