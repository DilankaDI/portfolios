
import type { Metadata } from "next";
import NethumdiSathnara from "./NethumdiSathnara";

export const metadata: Metadata = {
  title: "Nethumdi Sathnara | Chef & Culinary Professional",

  description:
    "Professional portfolio of Nethumdi Sathnara, a culinary professional with hands-on kitchen experience in Canada and Sri Lanka, specializing in food preparation, kitchen operations and culinary excellence.",

  keywords: [
    "Nethumdi Sathnara",
    "Chef",
    "Culinary Professional",
    "Professional Chef",
    "Kitchen Operations",
    "Food Preparation",
    "Canadian Cuisine",
    "Western Cuisine",
    "Hospitality Professional",
    "Chef Portfolio",
  ],

  openGraph: {
    title: "Nethumdi Sathnara | Chef & Culinary Professional",

    description:
      "Explore the professional portfolio of Nethumdi Sathnara, showcasing culinary experience, kitchen skills, education and professional development.",

    type: "profile",

    images: [
      {
        url: "/images/nethumdi-sathnara/nethumdi-sathnara.jpeg",
        width: 1200,
        height: 1200,
        alt: "Nethumdi Sathnara | Chef & Culinary Professional",
      },
    ],
  },
};

export default function Page() {
  return <NethumdiSathnara />;
}
