import Skills from "@/Component/Skills/Skills";
import Breadcrumb from "@/Component/Breadcrumb/Breadcrumb";

export const metadata = {
  title: "Skills",
};

export default function SkillsPage() {
  return (
    <main className="pageContent">
      <Breadcrumb current="Skills" />
      <Skills />
    </main>
  );
}
