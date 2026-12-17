import "./globals.css";

export const metadata = {
  title: "Mohamed Abdullahi Hassan — Facebook & Instagram Ads Specialist",
  description:
    "Facebook and Instagram ads portfolio: campaign strategy, ad creative, lead generation, testing and clear reporting for local businesses and growing brands.",
  openGraph: {
    title: "Mohamed Abdullahi Hassan — Facebook Ads Portfolio",
    description:
      "Ads that turn clicks into customers. Strategy, creative, testing and reporting in one place.",
    type: "website",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
