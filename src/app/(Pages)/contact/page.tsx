import Contact from "@/Component/Contact/Contact";
import Breadcrumb from "@/Component/Breadcrumb/Breadcrumb";

export const metadata = {
  title: "Contact",
};

export default function ContactPage() {
  return (
    <main className="pageContent">
      <Breadcrumb current="Contact" />
      <Contact />
    </main>
  );
}
