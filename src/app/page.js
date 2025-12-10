import Header from "@/components/Header";
import WelcomeSection from "@/components/WelcomeSection";
import AnnouncementsSection from "@/components/AnnouncementsSection";
import DashboardWidgets from "@/components/DashboardWidgets";
import MobileFooter from "@/components/MobileFooter";

export default function Home() {
  return (
    <>
      <div className="w-full mx-auto flex items-center justify-center pb-5 sm:pb-2 flex-col px-5 sm:px-8 bg-gradient-to-b from-[#E3E5E6] to-[#a4b4c7]">
        <Header />
        <div className="flex items-center justify-center w-full gap-4 flex-col">
          <WelcomeSection />
          <div className="flex flex-col lg:flex-row items-start justify-center gap-3 w-full">
            <div className="w-full lg:max-w-[50%] ">
              <AnnouncementsSection />
            </div>
            <div className="w-full lg:max-w-[50%] ">
              <DashboardWidgets />
            </div>
          </div>
        </div>
      </div>
      <MobileFooter />
    </>
  );
}
