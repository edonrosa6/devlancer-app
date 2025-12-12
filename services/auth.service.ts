import { api } from "./api";

export type LoginPayload = {
  email: string;
  password: string;
};

export type RegisterPayload = {
  name?: string;
  email: string;
  password: string;
};

export const AuthAPI = {
  async login(data: LoginPayload) {
    console.log("data: ", data);
    const res = await api.post("/api/auth/login", data);
    console.log(res);
    return res.data;
  },

  async register(data: RegisterPayload) {
    const res = await api.post("/api/auth/register", data);
        console.log(res);
    return res.data;
  },

  async me() {
    const res = await api.get("/api/auth/me");
        console.log(res);
    return res.data;
  },

  async logout() {
    const res = await api.post("/api/auth/logout");
        console.log(res);
    return res.data;
  },
};
