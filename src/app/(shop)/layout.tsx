import { Sidebar, TopMenu, Footer } from "../../components";

//lrc
export default function ShopLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="main-h-screen">
      <TopMenu />
      <Sidebar />

      <div className="p-0 sm:px-10">{children}</div>
      <Footer />
    </div>
  );
}
