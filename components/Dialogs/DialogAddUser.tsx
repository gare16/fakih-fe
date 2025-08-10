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
import { ReactNode, useEffect, useState } from "react";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../ui/select";
import api from "@/lib/api";

type UserForm = {
  id?: string;
  nik: string;
  nama: string;
  email: string;
  password?: string;
  alamat: string;
  role: string;
};

type ButtonProps = {
  title?: string;
  icon: ReactNode;
};

export function DialogAddUser({
  data,
  buttonProps,
}: {
  data?: UserForm;
  buttonProps: ButtonProps;
}) {
  const [formData, setFormData] = useState<UserForm>({
    nik: "",
    nama: "",
    email: "",
    alamat: "",
    role: "",
  });

  useEffect(() => {
    if (data) {
      setFormData(data);
    }
  }, [data]);

  const handleInputChange = (field: string, value: string) => {
    setFormData((prev) => ({
      ...prev,
      [field]: value,
    }));
  };

  const handleAdd = async () => {
    console.log("clicked");
    try {
      if (
        !formData.nik ||
        !formData.nama ||
        !formData.email ||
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

      if (data) {
        const response = await api.patch(`/users/${formData.id}`, {
          data: formData,
        });
        toast.success(
          `${response.data.message || "User berhasil ditambahkan"}`,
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
        setTimeout(() => {
          window.location.reload();
        }, 1000);
      }

      if (!data) {
        const result = await api.post("/auth/register", { data: formData });
        toast.success(result.data?.message || "User berhasil ditambahkan", {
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
      }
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
    formData.alamat &&
    formData.role;

  const IconComponent = buttonProps?.icon;

  const buttonIcon = () => {
    if (IconComponent) {
      return (
        <button className="py-1 px-2 flex rounded-lg bg-blue text-white gap-2">
          {buttonProps.icon}
          {buttonProps.title}
        </button>
      );
    }
    return null;
  };

  return (
    <Dialog>
      <DialogTrigger asChild>{buttonIcon()}</DialogTrigger>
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

          {!data && (
            <div className="flex flex-col gap-4">
              <Label className="text-left">Password</Label>
              <Input
                placeholder="Masukan Password"
                type="password"
                value={formData.password}
                onChange={(e) => handleInputChange("password", e.target.value)}
              />
            </div>
          )}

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
        <DialogFooter>
          <DialogClose asChild>
            <button
              disabled={!isFormValid}
              className="px-4 py-2 bg-blue text-white rounded-md disabled:bg-gray-400 disabled:cursor-not-allowed"
              type="button"
              onClick={async () => {
                await handleAdd();
              }}
            >
              {data ? "Update" : "Tambah"}
            </button>
          </DialogClose>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
