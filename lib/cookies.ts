"use server";

import { cookies } from "next/headers";

export async function setAuthToken(token: string) {
  cookies().set({
    name: "token",
    value: token,
    httpOnly: true, // aman dari akses JS
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: 60 * 60 * 24, // 1 hari
  });
}
