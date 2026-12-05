
import type { Course } from "@/lib/data/courses";

interface CourseJsonLdProps {
  course: Course;
}

export default function CourseJsonLd({
  course,
}: CourseJsonLdProps) {
  const courseSchema = {
    "@context": "https://schema.org",
    "@type": "Course",
    "@id": `https://saitechacademy.com/courses/${course.slug}#course`,
    name: course.title,
    description: course.longDescription || course.description,
    url: `https://saitechacademy.com/courses/${course.slug}`,
    provider: {
      "@type": "EducationalOrganization",
      "@id": "https://saitechacademy.com/#organization",
      name: "Sai Tech Academy",
      url: "https://saitechacademy.com",
    },
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(courseSchema).replace(/</g, "\\u003c"),
      }}
    />
  );
}
