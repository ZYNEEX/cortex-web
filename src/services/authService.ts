import { api } from "./api";
import type {LoginRequest, LoginResponse} from "../types/auth";

export async function login(
    data: LoginRequest
): Promise<LoginResponse> {
    const response = await api.post(
        "/auth/login",
        data
    );

    return response.data;
}