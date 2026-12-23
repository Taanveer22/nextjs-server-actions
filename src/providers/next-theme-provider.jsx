import { ThemeProvider } from "@teispace/next-themes";

export const NextThemeProvider = ({ children }) => {
  return (
    <ThemeProvider attribute="class" storage="cookie">
      {children}
    </ThemeProvider>
  );
};
