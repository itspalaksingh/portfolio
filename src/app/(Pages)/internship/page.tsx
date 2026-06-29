import Internship from "@/Component/Internship/Internship";
import Breadcrumb from "@/Component/Breadcrumb/Breadcrumb";

export const metadata = {
  title: "Internship",
};

export default function InternshipPage() {
  return (
    <main className="pageContent">
      <Breadcrumb current="Internship" />
      <Internship />
    </main>
  );
}
