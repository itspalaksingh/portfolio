import Hero from "@/Component/Hero/Hero";
import Breadcrumb from "@/Component/Breadcrumb/Breadcrumb";

export const metadata = {
  title: "Hero",
};

export default function HeroPage() {
  return (
    <main className="pageContent">
      <Breadcrumb current="Hero" />
      <Hero />
    </main>
  );
}
