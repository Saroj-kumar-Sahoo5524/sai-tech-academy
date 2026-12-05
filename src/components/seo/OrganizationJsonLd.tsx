
const organization = {
  "@context": "https://schema.org",
  "@type": ["EducationalOrganization", "LocalBusiness"],
  "@id": "https://saitechacademy.com/#organization",
  name: "Sai Tech Academy",
  url: "https://saitechacademy.com",
  telephone: "+919148531106",
  description:
    "Sai Tech Academy is an IT training institute in Bhubaneswar, Odisha, offering practical training in Java Full Stack, Python, Data Science, Data Engineering, DevOps and AI.",
  address: {
    "@type": "PostalAddress",
    streetAddress:
      "Plot No. 4708/1, Near Sainik School, Gajapati Nagar",
    addressLocality: "Bhubaneswar",
    addressRegion: "Odisha",
    postalCode: "751013",
    addressCountry: "IN",
  },
  areaServed: {
    "@type": "City",
    name: "Bhubaneswar",
  },
};

export default function OrganizationJsonLd() {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(organization).replace(/</g, "\\u003c"),
      }}
    />
  );
}
