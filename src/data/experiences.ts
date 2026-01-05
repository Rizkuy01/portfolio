export type Experience = {
  id: string;
  company: string;
  position: string;
  period: string;
  description: string;
  location: string;
  icon: string;
  logo: string;
};

export const experiences: Experience[] = [
  {
    id: "1",
    company: "PT. Kayaba Indonesia",
    position: "MIS Fullstack Web Developer, Internship",
    period: "August 2025 - January 2026",
    location: "Bekasi, Indonesia",
    description:
      "Collaborated with the MIS team to develop a digital dashboard for transforming manual inspections into a digitized process for the QA/QC department. Developed an integrated Work Order System to manage machine maintenance scheduling and a Manual Book Management System covering 11,000 production machines.",
    icon: "FaLaravel",
    logo: "/logo-kyb.png",
  },
  {
    id: "2",
    company: "GAOTek Inc.",
    position: "Web Content Uploading, Internship",
    period: "March 2025 - May 2025",
    location: "Remote - New York, USA",
    description:
      "Handled web content uploading for product listings using WordPress, ensuring accuracy and consistency across hundreds of items. Contributed to the optimization of e-commerce content and collaborated with cross-functional teams to streamline the content management workflow.",
    icon: "SiNextdotjs",
    logo: "/logo-gaotek.png",
  },
  {
    id: "3",
    company: "Kalbe Nutritionals",
    position: "Web Developer, MSIB Internship",
    period: "September 2024 - January 2025",
    location: "Jakarta, Indonesia",
    description:
      "Developed a web dashboard using ReactJS and TypeScript to calculate product nutrition facts formulas with high accuracy. Implemented dynamic formula visualization, validation for input data consistency, and exportable reports to support cross-functional usage.",
    icon: "FaReact",
    logo: "/logo-kalbe.png",
  },
  {
    id: "4",
    company: "Cipta Grafika Printing & Advertising",
    position: "IT Support, Internship",
    period: "October 2022 - May 2023",
    location: "Karawang, Indonesia",
    description:
      "Developed a custom web dashboard to monitor rejected production items and systematically log errors, improving issue resolution time by over 30%. Built a simple HR Information System (HRIS) to manage employee data and track attendance.",
    icon: "FaLaravel",
    logo: "/logo-cipta.png",
  },
];
