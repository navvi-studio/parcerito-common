import { Product, SystemParameter } from "@prisma/client";
import { LoginResponse } from "../models/responses";
import { APIClient, BaseResponse } from "./apiClient";

export class PublicAPIClient extends APIClient {

    API_ENDPOINT = "https://parcerito-dev.navvi.studio/api/v1";

    tokenAccessor = (): string | undefined => {
        return undefined;
    }

    request = async <T>(path: string, method: string, body?: any): Promise<T> => {
        const response = await fetch(path, {
            method: method,
            headers: {
                "Content-Type": "application/json",
                "Authorization": `Bearer ${this.tokenAccessor()}`,
            },
            body: JSON.stringify(body),
        });
        return await response.json();
    }

    login = async (email: string, password: string): Promise<BaseResponse<LoginResponse>> => {
        return await this.post("/auth/login", { email, password });
    }

    getProducts = async (): Promise<BaseResponse<Product[]>> => {
        return await this.get("/products");
    }

    getProduct = async (id: number): Promise<BaseResponse<Product>> => {
        return await this.get(`/products/${id}`);
    }

    getParameters = async (): Promise<BaseResponse<SystemParameter[]>> => {
        return await this.get("/system/parameters");
    }

}