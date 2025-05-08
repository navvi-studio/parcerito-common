export type ResponseError = {
    message: string;
    code: string;
};

export type BaseResponse<T> = {
    data: T | undefined;
    status: number | undefined;
    errors: ResponseError[] | undefined;
};

export abstract class APIClient {
    abstract API_ENDPOINT: string;

    tokenAccessor = async (): Promise<string | undefined> => {
        return undefined;
    };

    request = async <T>(
        path: string,
        method: string,
        body?: any,
        headers?: any,
    ): Promise<BaseResponse<T>> => {
        if (!headers) {
            headers = {
                'Content-Type': 'application/json',
                Authorization: `Bearer ${await this.tokenAccessor()}`,
            };
        }
        const response = await fetch(this.resolveUrl(path), {
            method: method,
            headers,
            body: body,
        });
        return await response.json();
    };

    requestJson = async <T>(
        path: string,
        method: string,
        body?: any,
    ): Promise<BaseResponse<T>> => {
        return this.request<T>(path, method, JSON.stringify(body));
    };

    resolveUrl = (path: string): string => {
        return this.API_ENDPOINT + path;
    };

    get = async <T>(path: string): Promise<BaseResponse<T>> => {
        const response = await this.request<T>(path, 'GET');
        return response;
    };

    post = async <T>(path: string, body: any): Promise<BaseResponse<T>> => {
        const response = await this.requestJson<T>(path, 'POST', body);
        return response;
    };
    put = async <T>(path: string, body: any): Promise<BaseResponse<T>> => {
        const response = await this.requestJson<T>(path, 'PUT', body);
        return response;
    };
    patch = async <T>(path: string, body: any): Promise<BaseResponse<T>> => {
        const response = await this.requestJson<T>(path, 'PATCH', body);
        return response;
    };
    delete = async <T>(path: string): Promise<BaseResponse<T>> => {
        const response = await this.requestJson<T>(path, 'DELETE');
        return response;
    };
}
