"use client";
import {
  DialogTrigger,
  DialogTitle,
  DialogHeader,
  DialogFooter,
  DialogContent,
  Dialog,
  DialogClose,
} from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { useState } from "react";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../ui/select";
import api from "@/lib/api";

export function DialogAddUser() {
  const [formData, setFormData] = useState({
    nik: "",
    nama: "",
    email: "",
    password: "",
    alamat: "",
    role: "",
  });

  const handleInputChange = (field: string, value: string) => {
    setFormData((prev) => ({
      ...prev,
      [field]: value,
    }));
  };

  const handleAdd = async () => {
    try {
      // Validate required fields
      if (
        !formData.nik ||
        !formData.nama ||
        !formData.email ||
        !formData.password ||
        !formData.alamat ||
        !formData.role
      ) {
        toast.error("Semua field harus diisi", {
          position: "top-right",
          autoClose: 2000,
          hideProgressBar: false,
          closeOnClick: true,
          pauseOnHover: true,
          draggable: true,
          progress: undefined,
          theme: "light",
        });
        return;
      }

      const result = await api.post("/auth/register", {
        data: formData,
      });

      toast.success(`${result.data?.message || "User berhasil ditambahkan"}`, {
        position: "top-right",
        autoClose: 2000,
        hideProgressBar: false,
        closeOnClick: true,
        pauseOnHover: true,
        draggable: true,
        progress: undefined,
        theme: "light",
      });

      setTimeout(() => {
        window.location.reload();
      }, 1000);
    } catch (error: any) {
      toast.error(`${error.response?.data?.message || "Terjadi kesalahan"}`, {
        position: "top-right",
        autoClose: 2000,
        hideProgressBar: false,
        closeOnClick: true,
        pauseOnHover: true,
        draggable: true,
        progress: undefined,
        theme: "light",
      });
    }
  };

  const isFormValid =
    formData.nik &&
    formData.nama &&
    formData.email &&
    formData.password &&
    formData.alamat &&
    formData.role;

  return (
    <Dialog>
      <DialogTrigger asChild>
        <button className="px-4 py-2 flex rounded-lg bg-blue text-white">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
            strokeWidth="1.5"
            stroke="currentColor"
            className="w-6 h-6"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M12 4.5v15m7.5-7.5h-15"
            />
          </svg>
          Tambah User
        </button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-[425px] bg-white">
        <DialogHeader className="items-center">
          <DialogTitle>Tambah User</DialogTitle>
        </DialogHeader>
        <div className="grid gap-4 py-4">
          <div className="flex flex-col gap-4">
            <Label className="text-left">NIK</Label>
            <Input
              placeholder="Masukan NIK"
              value={formData.nik}
              onChange={(e) => handleInputChange("nik", e.target.value)}
            />
          </div>

          <div className="flex flex-col gap-4">
            <Label className="text-left">Nama User</Label>
            <Input
              placeholder="Masukan Nama User"
              value={formData.nama}
              onChange={(e) => handleInputChange("nama", e.target.value)}
            />
          </div>

          <div className="flex flex-col gap-4">
            <Label className="text-left">Email</Label>
            <Input
              placeholder="Masukan Email"
              type="email"
              value={formData.email}
              onChange={(e) => handleInputChange("email", e.target.value)}
            />
          </div>

          <div className="flex flex-col gap-4">
            <Label className="text-left">Password</Label>
            <Input
              placeholder="Masukan Password"
              type="password"
              value={formData.password}
              onChange={(e) => handleInputChange("password", e.target.value)}
            />
          </div>

          <div className="flex flex-col gap-4">
            <Label className="text-left">Alamat</Label>
            <Input
              placeholder="Masukan Alamat"
              value={formData.alamat}
              onChange={(e) => handleInputChange("alamat", e.target.value)}
            />
          </div>

          <div className="flex flex-col gap-4">
            <Label className="text-left">Role</Label>
            <Select
              value={formData.role}
              onValueChange={(value) => handleInputChange("role", value)}
            >
              <SelectTrigger className="w-full bg-transparent">
                <SelectValue placeholder="Pilih Role" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="Admin">Admin</SelectItem>
                <SelectItem value="Petugas">Petugas</SelectItem>
                <SelectItem value="Pelanggan">Pelanggan</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>
        <DialogFooter className="">
          <button
            disabled={!isFormValid}
            className="px-4 py-2 bg-blue text-white rounded-md disabled:bg-gray-400 disabled:cursor-not-allowed"
            type="submit"
            onClick={handleAdd}
          >
            <DialogClose>Tambah</DialogClose>
          </button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
