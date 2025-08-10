import React, { ReactNode } from "react";

interface CardDataStatsProps {
  value: string | ReactNode;
  label: string;
  children: ReactNode;
}

const CardDataStats: React.FC<CardDataStatsProps> = ({
  children,
  value,
  label,
}) => {
  return (
    <div className="bg-white shadow rounded-lg p-6 flex flex-col items-center justify-center w-full h-60 dark:bg-boxdark">
      <div className="self-start text-gray-800">{children}</div>
      <div className="flex-1 flex items-center justify-center text-4xl font-semibold">
        {value}
      </div>
      <div className="text-gray-500 mt-4 text-sm">{label}</div>
    </div>
  );
};

export default CardDataStats;
