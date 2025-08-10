"use client";
import dynamic from "next/dynamic";
import { Banknote, Droplet, Users } from "lucide-react";
import { useEffect, useState } from "react";
import api from "@/lib/api";
const CardDataStats = dynamic(() => import("../CardDataStats"));
const ChartAjuan = dynamic(() => import("../Charts/ChartThree"));

type MonthlyData = {
  name: string;
  data: number[];
};

export type SeriesData = {
  totalPelanggan: number;
  totalTagihan: number;
  totalPemakaian: number;
  monthlyTagihan: MonthlyData[];
};

export const ECommerce = () => {
  const [series, setSeries] = useState<SeriesData | undefined>(undefined);
  useEffect(() => {
    const r = async () => {
      const response = await api.get("/bills/total/web");
      if (response.data) {
        setSeries(response.data);
      }
    };
    r();
  }, []);

  return (
    <>
      <h1 className="text-2xl py-4 font-bold">Welcome back, User</h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
        <CardDataStats label="Total Pelanggan" value={series?.totalPelanggan}>
          <Users />
        </CardDataStats>

        <CardDataStats
          label="Total Tagihan Bulan Ini"
          value={`${series?.totalTagihan.toLocaleString("id-ID")}`}
        >
          <Banknote />
        </CardDataStats>

        <CardDataStats
          label="Total Penggunaan"
          value={
            <>
              {series?.totalPemakaian} m<sup>3</sup>/s
            </>
          }
        >
          <Droplet />
        </CardDataStats>
      </div>

      <div className="mt-4 grid grid-cols-1 gap-4 md:mt-6 md:gap-6 2xl:mt-7.5 2xl:gap-7.5">
        <ChartAjuan series={series?.monthlyTagihan ?? []} />
      </div>
    </>
  );
};
