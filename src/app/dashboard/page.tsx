// src/app/dashboard/page.tsx
"use client";

import { signOut } from "next-auth/react";
import { Button } from "@/components/ui/button";

export default function DashboardPage() {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-100 dark:bg-teal-950">
      <div className="bg-white dark:bg-teal-900 p-8 rounded-lg shadow-md text-center">
        <h1 className="text-2xl font-bold mb-4">
          ¡Bienvenido al Dashboard!
        </h1>
        <p className="mb-6">
          Has iniciado sesión correctamente en el PMS.
        </p>
        <Button onClick={() => signOut({ callbackUrl: "/login" })}>
          Cerrar Sesión
        </Button>
      </div>
    </div>
  );
}