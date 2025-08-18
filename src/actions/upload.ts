"use server";

import { put } from "@vercel/blob/client";

export async function uploadAction(file: File) {
  //   const formData = new FormData();
  //   formData.append("image", file);

  const blobToken = process.env.BLOB_READ_WRITE_TOKEN;
  if (!blobToken) {
    throw new Error("BLOB_READ_WRITE_TOKEN environment variable is not set");
  }
  const res = await put(file.name, file, {
    access: "public",
    token: blobToken,
  });

  return res;
}
