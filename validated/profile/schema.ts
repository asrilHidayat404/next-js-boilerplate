import * as z from 'zod'
export const UpdateProfileSchema = z.object({
  full_name: z
    .string()
    .min(3, { message: "Full name must be at least 3 characters long" })
    .max(100, { message: "Full name must not exceed 100 characters" }),
  
  email: z
    .string()
    .email({ message: "Invalid email address" }),

  id_user: z
    .number({ message: "ID user wajib berupa angka" })
})
