// src/app/api/auth/[...nextauth]/route.ts

import NextAuth from "next-auth"
import CredentialsProvider from "next-auth/providers/credentials"
import { PrismaAdapter } from "@auth/prisma-adapter"
import { PrismaClient } from "@prisma/client"

const prisma = new PrismaClient()

export const authOptions = {
  adapter: PrismaAdapter(prisma),
  providers: [
    CredentialsProvider({
      // El nombre para mostrar en el formulario de inicio de sesión (si se genera automáticamente)
      name: "Credentials",
      credentials: {
        email: { label: "Email", type: "text", placeholder: "john.doe@example.com" },
        password: { label: "Password", type: "password" }
      },
      async authorize(credentials, req) {
        // Aquí añadiremos la lógica para buscar el usuario en la base de datos
        // y verificar su contraseña.
        
        // Por ahora, devolvemos un usuario de ejemplo
        if (credentials?.email && credentials?.password) {
            // Lógica de búsqueda de usuario y validación de contraseña irá aquí
            const user = { id: "1", name: "J Smith", email: "jsmith@example.com" }
            return user
        }
        
        // Si las credenciales no son válidas, devuelve null
        return null
      }
    })
  ],
  session: {
    strategy: "jwt",
  },
  secret: process.env.NEXTAUTH_SECRET,
}

const handler = NextAuth(authOptions)

export { handler as GET, handler as POST }