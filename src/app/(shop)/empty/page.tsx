import { IoCartOutline } from "react-icons/io5"

export default function EmptyPage() {
  return (
    <div className="flex justify-center items-center h-[800px]">
      <IoCartOutline size={100} className="text-gray-400 mb-5"/>
      <div className="flex flex-col justify-center items-center mb-5">
        <span className="text-gray-400 text-2xl">Your cart is empty</span>
      </div>
    </div>
  );
}