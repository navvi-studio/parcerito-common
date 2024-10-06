export type ResponseError = {
message: string;
code: string;
}

export type BaseResponse<T> = {
    data: T | undefined;
    status: number | undefined;
    errors: ResponseError[] | undefined;
}

export abstract class APIClient {

    abstract API_ENDPOINT: string;

    request = async <T>(path: string, method: string, body?: any): Promise<BaseResponse<T>> => {
        const response = await fetch(this.resolveUrl(path), {
            method: method,
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify(body),
        });
        return await response.json();
    }

    resolveUrl = (path: string): string => {
        return this.API_ENDPOINT + path;
    }

    get = async <T>(path: string): Promise<BaseResponse<T>> => {
        const response = await this.request<T>(path, "GET");
        return response;
    };

    post = async <T>(path: string, body: any): Promise<BaseResponse<T>> => {
        const response = await this.request<T>(path, "POST", body);
        return response;
    }
    put = async <T>(path: string, body: any): Promise<BaseResponse<T>> => {
        const response = await this.request<T>(path, "PUT", body);
        return response;
    }
    delete = async <T>(path: string): Promise<BaseResponse<T>> => {
        const response = await this.request<T>(path, "DELETE");
        return response;
    }

}