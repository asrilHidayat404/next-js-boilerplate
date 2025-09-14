export type AuthUserType = {
    message: string,
    user: UserType
}

interface UserType {
  id_user: number;      // sesuai schema
  email: string;
  avatar: string | null;
  full_name: string;
  password: string;
  role_id: number;
  created_at: string;   // atau Date jika kamu convert dari string
  updated_at: string;   // atau Date
  role?: RoleType
}

interface RoleType {
    id_role: number;
    role_name: string;
    created_at: string;
    updated_at: string;
  };