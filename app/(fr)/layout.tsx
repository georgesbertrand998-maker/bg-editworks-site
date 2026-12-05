import "../globals.css";
import { frenchMetadata, StructuredData } from "../site-head";

export const metadata = frenchMetadata;

export default function FrenchLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="fr"><body><StructuredData lang="fr" />{children}</body></html>;
}
