import Breadcrumb from "@/Component/Breadcrumb/Breadcrumb";
import Projects from "@/Component/Projects/Projects";

export const metadata = {
  title: "Projects",
};

export default function ProjectsPage() {
  return (
    <main className="pageContent">
      <Breadcrumb current="Projects" />
      <Projects />
    </main>
  );
}
