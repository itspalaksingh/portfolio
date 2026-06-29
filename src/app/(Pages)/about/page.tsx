import About from "@/Component/About/About";
import Breadcrumb from "@/Component/Breadcrumb/Breadcrumb";

export const metadata = {
  title: "About",
};

export default function AboutPage() {
  return (
    <main className="pageContent">
      <Breadcrumb current="About" />
      <About />
    </main>
  );
}
