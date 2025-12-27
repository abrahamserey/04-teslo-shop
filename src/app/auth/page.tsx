import Image from "next/image";
import { inter } from "../../config/fonts";

export default function Home() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      <h1 className={inter.className}>Hola mundo</h1>
    </div>
  );
}
