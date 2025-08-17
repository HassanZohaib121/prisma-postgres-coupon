'use client'
import { login, logout, register } from "@/actions/auth"
import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import Link from "next/link"
import { redirect } from "next/navigation"
import { useActionState, useEffect } from "react"
import { toast } from "sonner"
import { Dialog, DialogClose, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from "./ui/dialog"

export function LoginComponent() {
  const loginActionfunction = async (_state: { success: boolean; message: string; } | undefined, formData: FormData) => {
    const email = formData.get("email") as string;
    const password = formData.get("password") as string;
    return await login({ email, password });
  };
  const [state, loginAction] = useActionState(loginActionfunction, undefined);

  useEffect(() => {
    if (state?.success) {
      toast.success(state?.message);
      redirect("/admin");
    }
  }, [state]);

  return (
    <form action={loginAction} className="flex w-full max-w-sm flex-col gap-6">
      <Card>
        <CardHeader className="flex flex-col justify-center items-center gap-3">
          <CardTitle className="text-lg">Login</CardTitle>
          <CardDescription>
            Enter your credentials to access your account.
          </CardDescription>
        </CardHeader>
        <CardContent className="grid gap-6">
            <div className="grid gap-3">
            <Label htmlFor="email">Email</Label>
            <Input id="email" name="email" placeholder="Enter your email" />
          </div>
            <div className="grid gap-3">
            <Label htmlFor="password">Password</Label>
            <Input id="password" name="password" type="password" placeholder="Enter your password" />
          </div>
        </CardContent>
        <CardFooter className="flex flex-col gap-2">
          <Button type="submit" className="w-full">Login</Button>
          <span>
            Don&apos;t have an account?
            <Link href="/register" className="text-sm text-blue-600 hover:underline">
              Register
            </Link>
          </span>
        </CardFooter>
      </Card>
    </form>
  )
}

export function RegisterComponent() {
  const registerActionFunction = async (_state: { success: boolean; message: string; } | undefined, formData: FormData) => {
    const name = formData.get("name") as string;
    const username = formData.get("username") as string;
    const email = formData.get("email") as string;
    const password = formData.get("password") as string;
    return await register({ name, username, email, password });
  };
  const [state, registerAction] = useActionState(registerActionFunction, undefined);

  useEffect(() => {
    if (state?.success) {
      toast.success(state?.message);
      redirect("/admin");
    }
  }, [state]);
  return (
    <form action={registerAction} className="flex w-full max-w-sm flex-col gap-6">
      <Card>
        <CardHeader className="flex flex-col justify-center items-center gap-3">
          <CardTitle className="text-lg">Register</CardTitle>
              <CardDescription className="text-center">
                Create a new account by filling out the information below.
              </CardDescription>
            </CardHeader>
            <CardContent className="grid gap-6">
              <div className="grid gap-3">
                <Label htmlFor="name">Name</Label>
                <Input id="name" name="name" placeholder="Enter your name" />
              </div>
              <div className="grid gap-3">
                <Label htmlFor="username">Username</Label>
                <Input id="username" name="username" placeholder="Enter your username" />
              </div>
               <div className="grid gap-3">
                <Label htmlFor="email">Email</Label>
                <Input id="email" name="email" placeholder="Enter your email" />
              </div>
               <div className="grid gap-3">
                <Label htmlFor="password">Password</Label>
                <Input id="password" name="password" type="password" placeholder="Enter your password" />
              </div>
            </CardContent>
            <CardFooter className="flex flex-col gap-2">
              <Button type="submit" className="w-full">Register</Button>
              <span>
                Already have an account?
                <Link href="/login" className="text-sm text-blue-600 hover:underline">
                  Login
                </Link>
              </span>
            </CardFooter>
          </Card>
    </form>
  )
}

export function Logout() {
  async function logoutAction(_formData: FormData) {
    const result = await logout();
    console.log(result);
    if (result.success) {
      toast.success(result.message);
      redirect("/login");
    }
  }

  return (
    <Dialog>
        <DialogTrigger asChild>
          <Button variant="destructive">Logout</Button>
        </DialogTrigger>
        <DialogContent className="sm:max-w-[425px]">
          <DialogHeader>
            <DialogTitle>Logout</DialogTitle>
            <DialogDescription>
              Are you sure you want to logout?
            </DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <DialogClose asChild>
              <Button variant="outline">Cancel</Button>
            </DialogClose>
            <form action={logoutAction} className="flex max-w-sm flex-col gap-6">
              <Button type="submit" className="bg-red-500 hover:bg-red-600 text-white cursor-pointer">Logout</Button>
            </form>
          </DialogFooter>
        </DialogContent>
    </Dialog>
  )
}