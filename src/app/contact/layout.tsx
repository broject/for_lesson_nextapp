import type { Metadata } from "next";
import "../globals.css";

export const metadata: Metadata = {
  title: "Contact Page",
};

export default function NewsLayout({ children }: LayoutProps<"/">) {
  return <div id="contact-page">{children}</div>;
}
