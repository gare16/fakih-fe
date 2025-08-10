"use client";

import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { DynamicTable } from "./dynamic-table";
import { columns } from "@/data/column";
import { TagihanRow } from "@/types/column";
import { useEffect, useState } from "react";
import api from "@/lib/api";
import { formatDatesDeep } from "@/lib/format";

export function TableListChecking() {
  const col = columns.tagihan;

  const [series, setSeries] = useState<TagihanRow[]>();
  useEffect(() => {
    const r = async () => {
      const response = await api.get("/bills");
      if (response.data) {
        const formatted = formatDatesDeep(response.data.result);
        setSeries(formatted);
      }
    };
    r();
  }, []);

  return (
    <main className="p-4 md:p-6 border border-graydark rounded-md">
      <div className="overflow-x-auto bg-whiten dark:bg-transparent">
        <div className="mt-10 w-full mx-auto bg-white rounded-xl shadow-md p-4 overflow-x-auto">
          <DynamicTable columns={col} data={series} />
        </div>
      </div>
      <ToastContainer
        position="top-right"
        autoClose={3000}
        hideProgressBar={false}
        newestOnTop={false}
        closeOnClick
        rtl={false}
        pauseOnFocusLoss
        draggable
        pauseOnHover
        theme="light"
      />
    </main>
  );
}
