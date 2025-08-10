"use client";

import React, { useState } from "react";
import {
  DialogTrigger,
  DialogTitle,
  DialogHeader,
  DialogFooter,
  DialogContent,
  Dialog,
  DialogClose,
} from "@/components/ui/dialog";
import { toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import api from "@/lib/api";
import { Button } from "../ui/button";
import { Pencil } from "lucide-react";
import { TagihanRow } from "@/types/column";

interface DialogEditBillProps {
  bill: TagihanRow;
  onSuccess?: () => void;
}

const DialogEditBill = ({ bill, onSuccess }: DialogEditBillProps) => {
  const [isLoading, setIsLoading] = useState(false);

  const handleEdit = async (e: { preventDefault: () => void }) => {
    e.preventDefault();
    setIsLoading(true);

    try {
      await api.patch(`/bills/${bill.id}`);

      toast.success("Tagihan berhasil diperbarui!", {
        position: "top-right",
        autoClose: 2000,
        hideProgressBar: false,
        closeOnClick: true,
        pauseOnHover: true,
        draggable: true,
        progress: undefined,
        theme: "light",
      });

      if (onSuccess) {
        onSuccess();
      } else {
        window.location.reload();
      }
    } catch (error: any) {
      toast.error(
        `${error?.response?.data?.message || "Gagal memperbarui tagihan"}`,
        {
          position: "top-right",
          autoClose: 2000,
          hideProgressBar: false,
          closeOnClick: true,
          pauseOnHover: true,
          draggable: true,
          progress: undefined,
          theme: "light",
        }
      );
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Dialog>
      <DialogTrigger asChild>
        <button className="bg-blue text-white px-3 py-1 rounded text-sm hover:bg-green-600 transition-colors">
          <Pencil className="w-4 h-4" />
        </button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-[500px] bg-white">
        <DialogHeader>
          <DialogTitle className="text-2xl font-bold text-black">
            Edit Tagihan
          </DialogTitle>
          <p className="text-gray-600">
            Perbarui status tagihan untuk {bill.customerName}
          </p>
        </DialogHeader>

        <DialogFooter className="flex gap-4 pt-4">
          <DialogClose>
            <Button variant={"outline"} type="button" disabled={isLoading}>
              Batal
            </Button>
          </DialogClose>
          <Button
            onClick={handleEdit}
            variant={"outline"}
            className="text-black"
            disabled={isLoading}
          >
            {isLoading ? "Menyimpan..." : "Ubah Status"}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};

export default DialogEditBill;
