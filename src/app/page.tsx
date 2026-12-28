import NetflixPortfolio from "@/components/netflix/NetflixPortfolio";
import ThemeRopeSwitcher from "@/components/ThemeRopeSwitcher";

export default function Home() {
  return (
    <>
      <ThemeRopeSwitcher
        theme="netflix"
        targetUrl="https://jbsi-news-portfolio.vercel.app"
      />
      <NetflixPortfolio />
    </>
  );
}
