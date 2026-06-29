import Education from "@/Component/Education/Education";
import Breadcrumb from "@/Component/Breadcrumb/Breadcrumb";

export const metadata = {
  title: "Education",
};

export default function EducationPage() {
  return (
    <main className="pageContent">
      <Breadcrumb current="Education" />
      <Education />
    </main>
  );
}
