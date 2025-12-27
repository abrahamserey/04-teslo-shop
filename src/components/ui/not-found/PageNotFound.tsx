import Image from "next/image";
import Link from "next/link";

export const PageNotFound = () => {
  return (
    <div className="flex flex-col-reverse md:flex-row h-[800] w-full justify-center  items-center align-middle">
    <div className="text-center px-5 mx-5">
          <h1 className="text-6xl font-bold text-gray-800 mb-4">404</h1>
          <p className="text-2xl text-gray-600 mb-10">Page Not Found</p>
          <Link href="/" 
          className="mt-10 px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700">Go to Home</Link>
      </div>
      
      <div className="px-5 mx-5">
              <Image 
              src="/imgs/starman_750x750.png" 
              alt="Page Not Found" 
              width={550} 
              height={550} />
          </div>
          
    </div>
  );
}