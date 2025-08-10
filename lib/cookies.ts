"use server";

import { cookies } from "next/headers";

export async function setAuthToken(token: string) {
  cookies().set({
    name: "token",
    value: token,
    httpOnly: false, // aman dari akses JS
    secure: false,
    path: "/",
    maxAge: 60 * 60 * 24, // 1 hari
  });
}
