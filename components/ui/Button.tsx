import { ReactNode } from "react";

const Button = ({
  icon,
  title,
  handleClick,
  isLatest = false,
}: {
  icon: ReactNode;
  title: string;
  handleClick?: () => void;
  isLatest?: boolean;
}) => {
  return (
    <button
      onClick={handleClick}
      className={`flex items-center justify-center text-lg transition-all duration-300 text-black gap-2 border  ${isLatest ? "bg-blue-500 text-white border-transparent hover:bg-blue-600" : "bg-[#e0dcdc] border-[#cec1c1] hover:bg-[#c9c4c4]"} shadow-md p-[6px] px-3 pr-4 rounded-xl`}
    >
      {icon}
      <span>{title}</span>
    </button>
  );
};

export default Button;
