"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { Loader2 } from "lucide-react";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useToast } from "@/components/ui/toaster";
import { useAuth } from "@/context/auth-context";
import {
  loginSchema,
  registerSchema,
  type LoginFormValues,
  type RegisterFormValues,
} from "@/schemas/auth-schema";

type AuthMode = "login" | "register";

export function AuthDialog({ children }: { children: React.ReactNode }) {
  const [open, setOpen] = useState(false);
  const [mode, setMode] = useState<AuthMode>("login");
  const { login, register } = useAuth();
  const { toast } = useToast();

  const loginForm = useForm<LoginFormValues>({
    resolver: zodResolver(loginSchema),
    defaultValues: { email: "", password: "" },
  });

  const registerForm = useForm<RegisterFormValues>({
    resolver: zodResolver(registerSchema),
    defaultValues: { name: "", email: "", password: "" },
  });

  const isLogin = mode === "login";
  const isSubmitting = isLogin
    ? loginForm.formState.isSubmitting
    : registerForm.formState.isSubmitting;

  async function onLogin(values: LoginFormValues) {
    try {
      await login(values);
      setOpen(false);
      toast({ title: "Login realizado", variant: "success" });
    } catch {
      toast({
        title: "Não foi possível entrar",
        description: "Confira suas credenciais e tente novamente.",
        variant: "error",
      });
    }
  }

  async function onRegister(values: RegisterFormValues) {
    try {
      await register(values);
      setOpen(false);
      toast({ title: "Cadastro realizado", variant: "success" });
    } catch {
      toast({
        title: "Não foi possível cadastrar",
        description: "Revise os dados informados e tente novamente.",
        variant: "error",
      });
    }
  }

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>{children}</DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>{isLogin ? "Entrar no AppHunter" : "Criar conta"}</DialogTitle>
          <DialogDescription>
            {isLogin
              ? "Acesse sua área autenticada para votar e acompanhar apps."
              : "Crie sua conta para participar da comunidade AppHunter."}
          </DialogDescription>
        </DialogHeader>

        <form
          className="space-y-4"
          onSubmit={
            isLogin
              ? loginForm.handleSubmit(onLogin)
              : registerForm.handleSubmit(onRegister)
          }
        >
          {!isLogin ? (
            <div className="space-y-2">
              <Label htmlFor="name">Nome</Label>
              <Input id="name" autoComplete="name" {...registerForm.register("name")} />
              {registerForm.formState.errors.name ? (
                <p className="text-sm text-red-500">{registerForm.formState.errors.name.message}</p>
              ) : null}
            </div>
          ) : null}

          <div className="space-y-2">
            <Label htmlFor="email">E-mail</Label>
            <Input
              id="email"
              type="email"
              autoComplete="email"
              {...(isLogin ? loginForm.register("email") : registerForm.register("email"))}
            />
            {(isLogin ? loginForm.formState.errors.email : registerForm.formState.errors.email) ? (
              <p className="text-sm text-red-500">
                {(isLogin
                  ? loginForm.formState.errors.email
                  : registerForm.formState.errors.email
                )?.message}
              </p>
            ) : null}
          </div>

          <div className="space-y-2">
            <Label htmlFor="password">Senha</Label>
            <Input
              id="password"
              type="password"
              autoComplete={isLogin ? "current-password" : "new-password"}
              {...(isLogin
                ? loginForm.register("password")
                : registerForm.register("password"))}
            />
            {(isLogin
              ? loginForm.formState.errors.password
              : registerForm.formState.errors.password) ? (
              <p className="text-sm text-red-500">
                {(isLogin
                  ? loginForm.formState.errors.password
                  : registerForm.formState.errors.password
                )?.message}
              </p>
            ) : null}
          </div>

          <Button className="w-full" type="submit" disabled={isSubmitting}>
            {isSubmitting ? <Loader2 className="h-4 w-4 animate-spin" /> : null}
            {isLogin ? "Entrar" : "Cadastrar"}
          </Button>
        </form>

        <div className="mt-6 text-center text-sm text-[#667085]">
          {isLogin ? "Ainda não tem conta?" : "Já tem conta?"}{" "}
          <button
            type="button"
            className="font-semibold text-[#ff4d2e]"
            onClick={() => setMode(isLogin ? "register" : "login")}
          >
            {isLogin ? "Cadastre-se" : "Entrar"}
          </button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
