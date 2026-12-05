import "../globals.css";
import { englishMetadata, StructuredData } from "../site-head";

export const metadata = englishMetadata;

export default function EnglishLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body><StructuredData lang="en" />{children}</body></html>;
}
