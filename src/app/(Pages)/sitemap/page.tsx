import Breadcrumb from "@/Component/Breadcrumb/Breadcrumb";
import SiteMap from "@/Component/SiteMap/SiteMap";

export const metadata = {
  title: "Sitemap",
};

export default function SitemapPage() {
  return (
    <main className="pageContent">
      <Breadcrumb current="Sitemap" />
      <SiteMap />
    </main>
  );
}
