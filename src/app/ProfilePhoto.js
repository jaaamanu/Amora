"use client";

import { useEffect, useState } from "react";
import { supabase } from "./supabase";

// Redraws the picture as a smaller JPEG, which drops location and camera data
async function prepare(file) {
  const image = await createImageBitmap(file, { imageOrientation: "from-image" });
  const scale = Math.min(1, 1000 / Math.max(image.width, image.height));
  const canvas = document.createElement("canvas");
  canvas.width = Math.round(image.width * scale);
  canvas.height = Math.round(image.height * scale);
  canvas.getContext("2d").drawImage(image, 0, 0, canvas.width, canvas.height);
  return new Promise((resolve, reject) =>
    canvas.toBlob((blob) => (blob ? resolve(blob) : reject()), "image/jpeg", 0.85)
  );
}

export default function ProfilePhoto({ userId }) {
  const path = `${userId}/photo.jpg`;
  const [url, setUrl] = useState(null);
  const [message, setMessage] = useState("");

  async function show() {
    const { data } = await supabase.storage.from("photos").createSignedUrl(path, 3600);
    setUrl(data?.signedUrl ?? null);
  }

  useEffect(() => {
    show();
  }, [path]);

  async function upload(event) {
    const file = event.target.files[0];
    if (!file) return;
    setMessage("Uploading...");
    try {
      const photo = await prepare(file);
      const { error } = await supabase.storage.from("photos")
        .upload(path, photo, { upsert: true, contentType: "image/jpeg" });
      if (error) throw error;
      await show();
      setMessage("Photo saved.");
    } catch {
      setMessage("Could not upload that photo. Try a JPG or PNG.");
    }
  }

  return (
    <div className="flex flex-col items-center gap-3">
      <div className="h-56 w-44 overflow-hidden rounded-t-full rounded-b-2xl border-2 border-[#D9B77C] bg-[#F3DCE1]">
        {url && <img src={url} alt="Your profile photo" className="h-full w-full object-cover" />}
      </div>
      <label className="cursor-pointer text-center underline">
        {url ? "Change photo" : "Add your photo"}
        <input type="file" accept="image/jpeg,image/png,image/webp" onChange={upload} className="sr-only" />
      </label>
      {message && <p role="status" className="text-sm">{message}</p>}
    </div>
  );
}