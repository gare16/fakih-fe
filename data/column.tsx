import { Column, TagihanRow, UserRow } from "@/types/column";
import { Camera, Check, Pencil, Trash, X } from "lucide-react";
import DialogDeleteBill from "@/components/Dialogs/DialogDeleteBill";
import DialogEditBill from "@/components/Dialogs/DialogEditBill";
import Link from "next/link";
import { DialogAddUser } from "@/components/Dialogs/DialogAddUser";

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
      header: "Tanggal",
      accessor: "created_at",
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
            endpoint="/bills"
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
        <div className="flex gap-2 space-x-2">
          <DialogAddUser
            data={row}
            buttonProps={{
              icon: <Pencil className="bg-blue text-white rounded-full p-1" />,
              title: "",
            }}
          />
          <DialogDeleteBill
            endpoint="/users"
            billId={row.id}
            customerName={row.nama}
            onSuccess={() => window.location.reload()}
          />
        </div>
      ),
    },
  ],
};
