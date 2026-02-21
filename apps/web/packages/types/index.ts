export type UserRole = "user" | "organization" | "admin";

export interface UserProfile {
  uid: string;
  role: UserRole;
  email: string;
}
