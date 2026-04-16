import { LanguageProvider } from "../hooks/use-language";

interface ProviderProps {
  children: React.ReactNode;
}

export function Provider({ children }: ProviderProps) {
  return <LanguageProvider>{children}</LanguageProvider>;
}
