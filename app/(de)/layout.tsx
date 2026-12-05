import "../globals.css";
import { germanMetadata, StructuredData } from "../site-head";

export const metadata = germanMetadata;

export default function GermanLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="de"><body><StructuredData lang="de" />{children}</body></html>;
}
