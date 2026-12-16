import Footer from "@/home/components/Footer";
import { PageHeader } from "@/components/PageHeader";
import ServiceCategory from "@/services/components/ServiceCategory";
import { serviceCategories } from "@/services/components/servicesData";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Services & Prices",
  description:
    "Haircuts, skin fades, beard trims and hot towel shaves at Common Ground Barbershop in Edmonton, AB. See our full menu and prices.",
  path: "/services",
});

export default function ServicesPage() {
  return (
    <>
      <PageHeader title="SERVICES" subtitle="What we are known for" />

      <main className="services-page">
        {serviceCategories.map((category) => (
          <ServiceCategory
            key={category.title}
            title={category.title}
            services={category.services}
          />
        ))}
      </main>

      <Footer />
    </>
  );
}