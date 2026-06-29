import Breadcrumb from "@/Component/Breadcrumb/Breadcrumb";
import FAQ from "@/Component/FAQ/FAQ";

export const metadata = {
  title: "FAQ",
};

export default function FAQPage() {
  return (
    <main className="pageContent">
      <Breadcrumb current="FAQ" />
      <FAQ />
    </main>
  );
}
