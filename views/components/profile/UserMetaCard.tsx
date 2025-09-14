"use client";

import axios from "axios";
import { Camera } from "lucide-react";
import { useRef, useState, useEffect } from "react";
import { Button } from "../ui/button";
import useAuth from "@/hooks/useAuth";
import { Skeleton } from "../ui/skeleton";

function UserMetaCard() {
  const { authUser, loading } = useAuth();
  const [preview, setPreview] = useState<string>(""); // preview lokal
  const [saving, setSaving] = useState(false);
  const imgInput = useRef<HTMLInputElement>(null);

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!imgInput.current?.files?.[0]) return;

    const formData = new FormData();
    formData.append("avatar", imgInput.current.files[0]);
    formData.append("id_user", authUser?.user.id_user?.toString() || "");

    try {
      setSaving(true);
      const res = await axios.post("/api/profile/avatar", formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });

      if (res.status === 200) {
        window.location.href = "/dashboard/account-settings";
      }
    } catch (err) {
      console.error(err);
    } finally {
      setSaving(false);
    }
  };

  const handlePreview = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (ev) => {
      if (ev.target?.result) {
        setPreview(ev.target.result as string); // simpan preview
      }
    };
    reader.readAsDataURL(file);
  };

  // Tentukan source avatar
  const avatarSrc = preview
    ? preview // preview lokal
    : authUser?.user.avatar
    ? `/storage/${authUser.user.avatar}` // dari DB
    : "/illustrations/login-bg.png"; // fallback default

  return (
    <div className="rounded-2xl border border-gray-200 p-5 lg:p-6 dark:border-gray-800">
      <form
        className="flex flex-col gap-5 xl:flex-row xl:items-center xl:justify-between"
        encType="multipart/form-data"
        onSubmit={handleSave}
      >
        <div className="flex w-full flex-col items-center gap-6 xl:flex-row">
          <div className="relative">
            {loading ? (
              <Skeleton className="h-20 w-20 rounded-full" />
            ) : (
              <img
                src={avatarSrc}
                alt="avatar"
                className="h-20 w-20 rounded-full object-cover"
              />
            )}

            <input
              type="file"
              id="avatar"
              ref={imgInput}
              accept="image/*"
              className="hidden"
              onChange={handlePreview}
            />

            <label
              htmlFor="avatar"
              className="absolute right-0 bottom-0 flex items-center justify-center rounded-full border border-black bg-white p-1 text-black dark:border-white dark:bg-black dark:text-white cursor-pointer w-9 h-9"
            >
              <Camera size={20} />
            </label>
          </div>

          <div className="order-3 xl:order-2">
            <h4 className="mb-2 text-center text-lg font-semibold text-gray-800 xl:text-left dark:text-white/90">
              {loading ? (
                <Skeleton className="h-6 w-40 rounded-md" />
              ) : (
                authUser?.user.full_name
              )}
            </h4>

            <div className="flex flex-col items-center gap-2 text-center xl:flex-row xl:gap-4 xl:text-left">
              <div className="flex items-center gap-2 text-sm text-gray-500 dark:text-gray-400">
                {loading ? (
                  <>
                    <Skeleton className="h-4 w-10 rounded-md" />
                    <span className="h-3.5 w-px bg-gray-300 dark:bg-gray-700" />
                    <Skeleton className="h-4 w-20 rounded-md" />
                  </>
                ) : (
                  <>
                    <span>Role</span>
                    <span className="h-3.5 w-px bg-gray-300 dark:bg-gray-700" />
                    <span className="capitalize">
                      {authUser?.user.role?.role_name}
                    </span>
                  </>
                )}
              </div>
            </div>
          </div>
        </div>

        {preview && (
          <Button type="submit" disabled={saving}>
            {saving ? "Saving..." : "Save Change"}
          </Button>
        )}
      </form>
    </div>
  );
}

export default UserMetaCard;
