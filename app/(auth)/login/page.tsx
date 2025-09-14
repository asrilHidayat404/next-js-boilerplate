"use client"

import axios from "axios"
export default function LoginPage() {
  return (
    <div className="bg-muted flex min-h-svh flex-col items-center justify-center p-6 md:p-10">
      <div className="w-full max-w-sm md:max-w-3xl">
        <LoginForm />
      </div>
    </div>
  )
}
import { cn } from "@/lib/utils"
import { Button } from "@/views/components/ui/button"
import { Input } from "@/views/components/ui/input"
import { Label } from "@/views/components/ui/label"
import { Card, CardContent } from "@/views/components/ui/card"
import { useEffect, useState } from "react"
import Image from "next/image"
import { ArrowLeftCircle, LoaderIcon, MoveLeft } from "lucide-react"

export function LoginForm({
  className,
  ...props
}: React.ComponentProps<"div">) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isShowPassword, setIsShowPassword] = useState(false);

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  useEffect(() => {
    const token = localStorage.getItem("token");
    if (token) {
      window.location.href = "/dashboard";
    }
  }, []);

 const SignIn = async (e: React.FormEvent) => {
  e.preventDefault();
  setLoading(true);

  try {
    const res = await axios.post("/api/sign-in", {
      email,
      password,
    });

    if (res.status === 200) {
      window.location.href = "/dashboard";
    }
  } catch (err: any) {
    // redirect biar FlashMessage tetap kebaca dari cookie
    window.location.reload();
  } finally {
    setLoading(false);
  }
};

  return (
    <div className={cn("flex flex-col gap-6", className)} {...props}>
      <Card className="overflow-hidden p-0">
        <CardContent className="grid p-0 md:grid-cols-2">
          <form className="p-6 md:p-8" onSubmit={SignIn}>
            <div className="flex flex-col gap-6">
              <div className="flex flex-col items-center text-center">
                <h1 className="text-2xl font-bold">NEXT GEN'Z</h1>
                <p className="text-muted-foreground text-balance">
                  Login to your account
                </p>
              </div>
              <div className="grid gap-3">
                <Label htmlFor="email">Email</Label>
                <Input
                  id="email"
                  type="email"
                  placeholder="m@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
              </div>
              <div className="grid gap-3">
                <div className="flex items-center">
                  <Label htmlFor="password">Password</Label>
                </div>
                <Input id="password" type={isShowPassword ? "text" : "password"} required value={password}
                  onChange={(e) => setPassword(e.target.value)} />
              </div>
              <div className="flex items-center gap-2">
                <Input
                  id="showPassword"
                  type="checkbox"
                  checked={isShowPassword}
                  onChange={() => setIsShowPassword(prev => !prev)}
                  className="h-4 w-4 cursor-pointer"
                />
                <Label htmlFor="showPassword" className="text-sm">
                  Show Password
                </Label>
              </div>
              <Button type="submit" disabled={loading} className="w-full flex items-center justify-center gap-2 cursor-pointer">
                {loading && <LoaderIcon className="animate-spin h-5 w-5" />}
                <span>{loading ? "Loading..." : "Login"}</span>
              </Button>

              {/* <div className="after:border-border relative text-center text-sm after:absolute after:inset-0 after:top-1/2 after:z-0 after:flex after:items-center after:border-t">
                <span className="bg-card text-muted-foreground relative z-10 px-2">
                  Or continue with
                </span>
              </div> */}
              <div className="text-center text-sm flex justify-start gap-3 items-center cursor-pointer">
                <ArrowLeftCircle /> Back
              </div>
            </div>
          </form>
          <div className="relative hidden md:block">
            <Image
              src="/illustrations/login-bg.png"
              alt="Login Background"
              fill
              className="object-contain dark:brightness-[0.7] dark:grayscale"
            />
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
