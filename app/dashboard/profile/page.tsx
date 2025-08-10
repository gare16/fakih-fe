"use client";

import Breadcrumb from "@/components/Breadcrumbs/Breadcrumb";
import api from "@/lib/api";
import Image from "next/image";

import { useEffect, useState } from "react";

interface User {
  nik: string;
  email: string;
  nama: string;
  alamat: string;
  role: string;
}
const Profile = () => {
  const [user, setUser] = useState<string>("");
  const [profile, setProfile] = useState<User>();

  const fetchData = async () => {
    const result = await api.get(`/users/${user}`);
    setProfile(result?.data.result);
  };

  useEffect(() => {
    if (typeof window !== "undefined") {
      const a = localStorage.getItem("name") || "";

      setUser(a);
    }
  }, [profile]);

  useEffect(() => {
    if (!user) {
      return;
    } else {
      fetchData();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [user]);

  return (
    <>
      <Breadcrumb pageName="Profile" />
      <div className="overflow-hidden rounded-sm border border-stroke bg-white shadow-default dark:border-strokedark dark:bg-boxdark">
        <div className="relative z-20 h-35 md:h-65">
          <Image
            src={"/images/cover/cover-01.png"}
            alt="profile cover"
            className="h-full w-full rounded-tl-sm rounded-tr-sm object-cover object-center"
            width={970}
            height={260}
          />
        </div>
        <div className="px-4 pb-6 text-center lg:pb-8 xl:pb-11.5">
          <div className="relative z-30 mx-auto -mt-22 h-30 w-full max-w-30 rounded-full bg-white/20 p-1 backdrop-blur sm:h-44 sm:max-w-44 sm:p-3">
            <div className="relative drop-shadow-2">
              <Image
                src={"/images/avatar/avatar.jpg"}
                className="rounded-full"
                width={160}
                height={160}
                alt="profile"
              />
            </div>
          </div>
          <div className="mt-4">
            <div className="max-w-md mx-auto bg-white shadow-lg rounded-xl p-6">
              <h2 className="text-2xl font-bold mb-4">Profil Pengguna</h2>
              <div className="space-y-3">
                <div>
                  <span className="font-semibold">NIK:</span> {profile?.nik}
                </div>
                <div>
                  <span className="font-semibold">Nama:</span> {profile?.nama}
                </div>
                <div>
                  <span className="font-semibold">Email:</span> {profile?.email}
                </div>
                <div>
                  <span className="font-semibold">Alamat:</span>{" "}
                  {profile?.alamat}
                </div>
                <div>
                  <span className="font-semibold">Role:</span> {profile?.role}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Profile;
