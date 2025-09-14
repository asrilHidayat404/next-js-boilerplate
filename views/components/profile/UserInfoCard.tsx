"use client";
import { LoaderCircle, Pen } from "lucide-react";
import { FormEventHandler, useEffect, useState } from "react";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "../ui/dialog";
import { Button } from "../ui/button";
import { Label } from "../ui/label";
import { Input } from "../ui/input";
import axios from "axios";
import useAuth from "@/hooks/useAuth";
import { Skeleton } from "../ui/skeleton";
import { useRouter } from "next/navigation";

export default function UserInfoCard() {
  const { authUser, loading } = useAuth();
  console.log(authUser?.user);

  const [form, setForm] = useState({
    id_user: authUser?.user.id_user,
    full_name: "",
    email: "",
  });

  useEffect(() => {
    if (authUser?.user) {
      setForm({
        id_user: authUser.user.id_user,
        full_name: authUser.user.full_name,
        email: authUser.user.email,
      });
    }
  }, [authUser]);

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [loadings, setLoadings] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrors({});
    setLoadings(true);

    console.log(form);

    try {
      const res = await axios.put("/api/profile", form);
      // 🚀 nanti flash message bisa ditrigger di sini

      if (res.status === 200) {
        window.location.href = "/dashboard/account-settings";
      }
    } catch (err: any) {
      // if (err.response?.status === 422) {
      //   // tangkap error validasi
      //   if (err.response.data.errors) {
      //     // Zod: array of errors
      //     const zodErrors: Record<string, string> = {};
      //     err.response.data.errors.forEach((zErr: any) => {
      //       zodErrors[zErr.path[0]] = zErr.message;
      //     });
      //     console.log(zodErrors);
      //     setErrors(zodErrors);
      //   } else {
      //     // manual: object errors
      //     setErrors(err.response.data.errors || {});
      //   }
      // }
      window.location.href = "/dashboard/account-settings";
    } finally {
      setLoadings(false);
    }
  };

  const [dialogOpen, setDialogOpen] = useState(false);

  return (
    <div className="rounded-2xl border border-gray-200 p-5 lg:p-6 dark:border-gray-800">
      <div className="flex flex-col gap-6 lg:flex-row lg:items-start lg:justify-between">
        <div>
          <h4 className="text-lg font-semibold text-gray-800 lg:mb-6 dark:text-white/90">
            Personal Information
          </h4>

          <div
            className={`grid ${
              authUser?.user.role?.role_name !== "Mahasiswa"
                ? "grid-cols-1"
                : "grid-cols-2"
            } place-content-between pt-3 gap-4 lg:gap-7 2xl:gap-x-32`}
          >
            <div>
              <p className="mb-2 text-xs leading-normal text-gray-500 dark:text-gray-400">
                Full Name
              </p>
              {loading ? (
                <Skeleton className="h-6 w-full" />
              ) : (
                <p className="text-sm font-medium text-gray-800 dark:text-white/90">
                  {authUser?.user.full_name}
                </p>
              )}
            </div>

            <div>
              <p className="mb-2 text-xs leading-normal text-gray-500 dark:text-gray-400">
                Role
              </p>
              {loading ? (
                <Skeleton className="h-6 w-full" />
              ) : (
                <p className="text-sm font-medium text-gray-800 dark:text-white/90 capitalize">
                  {authUser?.user.role?.role_name}
                </p>
              )}
            </div>

            <div>
              <p className="mb-2 text-xs leading-normal text-gray-500 dark:text-gray-400">
                Email address
              </p>
              {loading ? (
                <Skeleton className="h-6 w-full" />
              ) : (
                <p className="text-sm font-medium text-gray-800 dark:text-white/90">
                  {authUser?.user.email}
                </p>
              )}
            </div>
          </div>
        </div>
        <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
          <DialogTrigger asChild>
            <Button variant="default">
              <Pen />
              Edit
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-[425px] lg:w-[769px]">
            <DialogHeader>
              <DialogTitle>Edit profile</DialogTitle>
              <DialogDescription>
                Make changes to your profile here. Click save when you&apos;re
                done.
              </DialogDescription>
            </DialogHeader>
            <form onSubmit={handleSubmit}>
              <div className={`grid grid-cols-1 gap-4`}>
                <div className="grid gap-3">
                  <Label htmlFor="fullname">Full Name</Label>
                  <Input
                    id="fullname"
                    type="text"
                    name="full_name"
                    value={form.full_name}
                    onChange={handleChange}
                  />
                  {errors.full_name && (
                    <p className="mt-1 text-sm text-red-500">
                      {errors.full_name}
                    </p>
                  )}
                </div>
                <div className="grid gap-3">
                  <Label htmlFor="email">Email</Label>
                  <Input
                    id="email"
                    type="text"
                    name="email"
                    value={form.email}
                    onChange={handleChange}
                  />
                  {errors.email && (
                    <p className="mt-1 text-sm text-red-500">{errors.email}</p>
                  )}
                </div>
              </div>
              <DialogFooter className="mt-3">
                <DialogClose asChild>
                  <Button variant="destructive">Cancel</Button>
                </DialogClose>
                <Button type="submit" disabled={loadings}>
                  {loadings ? "Updating..." : "Update"}
                </Button>
              </DialogFooter>
            </form>
          </DialogContent>
        </Dialog>
      </div>
    </div>
  );
}
