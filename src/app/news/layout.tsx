import type { Metadata } from "next";
import "../globals.css";

export const metadata: Metadata = {
  title: "News Page",
};

export default function NewsLayout({ children }: LayoutProps<"/">) {
  return <div id="news-page">{children}</div>;
}
