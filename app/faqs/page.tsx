import FAQSection from "@/faqs/components/FAQSection";
import Footer from "@/home/components/Footer";
import { PageHeader } from "@/components/PageHeader";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "FAQs",
  description:
    "Answers to common questions about Common Ground Barbershop in Edmonton: booking, walk-ins, pricing, payment and how long a cut takes.",
  path: "/faqs",
});

export default function FaqsPage() {
  return (
    <>
      <PageHeader title="FAQs" subtitle="Questions & Answers" />
      <FAQSection />
      <Footer />
    </>
  );
}
