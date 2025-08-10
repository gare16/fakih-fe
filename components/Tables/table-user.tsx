"use client";

import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { DialogAddUser } from "../Dialogs/DialogAddUser";
import { DynamicTable } from "./dynamic-table";
import { columns } from "@/data/column";
import { UserRow } from "@/types/column";
import { useEffect, useState } from "react";
import api from "@/lib/api";
import { Plus } from "lucide-react";

export function TableUser() {
  const col = columns.users;
  const [data, setData] = useState<UserRow[] | undefined>(undefined);
  useEffect(() => {
    const r = async () => {
      const response = await api.get("/users");
      if (response.data) {
        setData(response.data.result);
      }
    };
    r();
  }, []);
  return (
    <main className="p-4 md:p-6 border border-graydark rounded-md">
      <div className="overflow-x-auto bg-whiten dark:bg-transparent">
        <div className="w-full mb-6">
          <div className="flex gap-4 items-end justify-between">
            <DialogAddUser
              buttonProps={{ icon: <Plus />, title: "Tambah User" }}
            />
          </div>
        </div>
        <div className="mt-10 w-full mx-auto bg-white rounded-xl shadow-md p-4 overflow-x-auto">
          <DynamicTable columns={col} data={data} />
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
