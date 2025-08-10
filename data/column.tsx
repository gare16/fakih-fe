import { Column, TagihanRow, UserRow } from "@/types/column";
import { Camera, Check, Pencil, Trash, X } from "lucide-react";
import DialogDeleteBill from "@/components/Dialogs/DialogDeleteBill";
import DialogEditBill from "@/components/Dialogs/DialogEditBill";
import Link from "next/link";

export const columns: {
  tagihan: Column<TagihanRow>[];
  users: Column<UserRow>[];
} = {
  tagihan: [
    { header: "ID Tagihan", accessor: "id" },
    { header: "Nama Pelanggan", accessor: "customerName" },
    { header: "Catatan Awal", accessor: "startReading" },
    { header: "Catatan Akhir", accessor: "endReading" },
    { header: "Pemakaian (m3)", accessor: "usage" },
    { header: "0–10 (m3)", accessor: "usage0To10" },
    { header: "11–20 (m3)", accessor: "usage11To20" },
    { header: "20 ke atas (m3)", accessor: "usageAbove20" },
    { header: "Beban (Rp. 5000)", accessor: "baseCharge" },
    { header: "0–10 (Rp. 500)", accessor: "cost0To10" },
    { header: "11–20 (Rp. 600)", accessor: "cost11To20" },
    { header: "20 Ke atas (Rp. 700)", accessor: "costAbove20" },
    {
      header: "Total Pembayaran",
      accessor: "totalPayment",
      className: "font-bold",
    },
    {
      header: "Status",
      accessor: "status",
      render: (row) =>
        row.status === "Sudah_Dibayar" ? (
          <Check className="bg-blue text-white rounded-full p-1" />
        ) : (
          <X className="bg-meta-1 text-white rounded-full p-1" />
        ),
    },
    {
      header: "Bukti",
      accessor: "proof",
      render: (row) =>
        row.status === "Sudah_Dibayar" ? (
          <Link
            href={`${process.env.NEXT_PUBLIC_BASE_URL_API}/view/image/${row.id}`}
            target="_blank"
          >
            <Camera />
          </Link>
        ) : (
          "-"
        ),
    },
    {
      header: "Aksi",
      accessor: "action",
      render: (row) => (
        <div className="flex space-x-2">
          <DialogEditBill
            bill={row}
            onSuccess={() => window.location.reload()}
          />
          <DialogDeleteBill
            billId={row.id}
            customerName={row.customerName}
            onSuccess={() => window.location.reload()}
          />
        </div>
      ),
    },
  ],
  users: [
    { header: "ID User", accessor: "id" },
    { header: "NIK", accessor: "nik" },
    { header: "Nama User", accessor: "nama" },
    { header: "Email", accessor: "email" },
    { header: "Alamat", accessor: "alamat" },
    { header: "Role", accessor: "role" },
    {
      header: "Aksi",
      accessor: "action",
      render: (row) => (
        <div className="flex space-x-2">
          <button
            onClick={() => {
              // Replace with actual action logic for the user (e.g., editing or viewing user details)
              console.log("Perform action on user edit:", row.id);
            }}
            className="bg-green-500 text-white px-3 py-1 rounded text-sm"
          >
            <Pencil className="bg-blue text-white rounded-full p-1" />
          </button>
          <button
            onClick={() => {
              // Replace with actual action logic for the user (e.g., editing or viewing user details)
              console.log("Perform action on user delete:", row.id);
            }}
            className="bg-green-500 text-white px-3 py-1 rounded text-sm"
          >
            <Trash className="bg-meta-1 text-white rounded-full p-1" />
          </button>
        </div>
      ),
    },
  ],
};
