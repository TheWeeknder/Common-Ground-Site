import Footer from "@/home/components/Footer";
import { Gallery24 } from "@/gallery/components/Gallery24";
import { PageHeader } from "@/components/PageHeader";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Portfolio",
  description:
    "Fades, classic cuts and shaves by the barbers at Common Ground Barbershop in Edmonton, AB. Browse our recent work.",
  path: "/gallery",
});

export default function GalleryPage() {
  return (
    <>
      <PageHeader title="Portfolio" subtitle="Browse Through Our Portfolio" />
      <Gallery24 />
      <Footer />
    </>
  );
}
