import { ThemeProvider } from "@teispace/next-themes";

function NextThemeProvider({ children }) {
  return (
    <ThemeProvider attribute="class" storage="cookie">
      {children}
    </ThemeProvider>
  );
}

export default NextThemeProvider;
