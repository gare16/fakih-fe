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
import Image from "next/image";
import api from "@/lib/api";
import { Button } from "../ui/button";
import { Trash } from "lucide-react";

interface DialogDeleteBillProps {
  billId: string;
  customerName?: string;
  onSuccess?: () => void;
}

const DialogDeleteBill = ({
  billId,
  customerName,
  onSuccess,
}: DialogDeleteBillProps) => {
  const [isLoading, setIsLoading] = useState(false);

  const handleDelete = async (e: { preventDefault: () => void }) => {
    e.preventDefault();
    setIsLoading(true);

    try {
      await api.delete(`/bills/${billId}`);

      toast.success("Tagihan berhasil dihapus!", {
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
        `${error?.response?.data?.message || "Gagal menghapus tagihan"}`,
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
        <button className="bg-meta-1 text-white px-3 py-1 rounded text-sm hover:bg-red-600 transition-colors">
          <Trash className="w-4 h-4" />
        </button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-[425px] bg-white">
        <Image
          src={"/images/cover/cover-delete.png"}
          width={500}
          height={550}
          alt="Delete Cover."
        />
        <DialogHeader className="items-center">
          <DialogTitle className="text-2xl font-bold text-black">
            Hapus Tagihan?
          </DialogTitle>
          <p className="mx-10 text-center">
            Apakah Anda yakin ingin menghapus tagihan
          </p>
          {customerName && (
            <p className="font-semibold text-center">{customerName}?</p>
          )}
          <p className="text-center">
            Anda
            <span className="text-meta-1"> tidak akan dapat </span>
            memulihkannya
          </p>
        </DialogHeader>
        <DialogFooter className="flex gap-10">
          <DialogClose>
            <Button
              variant={"outline"}
              className="text-body border-none"
              disabled={isLoading}
            >
              Batal
            </Button>
          </DialogClose>
          <button
            className="px-4 py-2 bg-meta-1 text-white rounded-md disabled:opacity-50"
            type="submit"
            onClick={handleDelete}
            disabled={isLoading}
          >
            {isLoading ? "Menghapus..." : "Hapus"}
          </button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};

export default DialogDeleteBill;
