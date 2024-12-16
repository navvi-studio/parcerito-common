import {
    SystemParameter,
    Customer,
    StaffLoginResponseDto,
    StaffUser,
    ExtendedOrderFullDTO,
    UpdateOrderDeliveryAddressDTO,
    Order,
    UpdateOrderStatusDTO,
    CustomerProfileResponse,
    AddManualPointsDTO,
    ConsumePointsDTO,
} from '../models';
import { APIClient, BaseResponse } from './apiClient';

export class PrivateAPIClient extends APIClient {
    API_ENDPOINT = 'https://parcerito-dev.navvi.studio/api/v1';

    constructor(API_ENDPOINT?: string) {
        super();
        if (API_ENDPOINT) this.API_ENDPOINT = API_ENDPOINT;
    }

    tokenAccessor = async (): Promise<string | undefined> => {
        return undefined;
    };

    request = async <T>(
        path: string,
        method: string,
        body?: any,
    ): Promise<T> => {
        const response = await fetch(this.resolveUrl(path), {
            method: method,
            headers: {
                'Content-Type': 'application/json',
                Authorization: `Bearer ${await this.tokenAccessor()}`,
            },
            body: JSON.stringify(body),
        });
        return await response.json();
    };

    login = async (
        username: string,
        password: string,
    ): Promise<BaseResponse<StaffLoginResponseDto>> => {
        return await this.post('/admin/auth/login', { username, password });
    };

    getMe = async (): Promise<BaseResponse<StaffUser>> => {
        return await this.get('/admin/staff/me');
    };

    setParameter = async (
        code: string,
        value: string,
    ): Promise<BaseResponse<SystemParameter>> => {
        return await this.put(`/admin/system/parameters/`, { code, value });
    };

    getOrders = async (): Promise<BaseResponse<ExtendedOrderFullDTO[]>> => {
        return await this.get('/admin/orders');
    };

    getRecentlyClosedOrders = async (): Promise<
        BaseResponse<ExtendedOrderFullDTO[]>
    > => {
        return await this.get('/admin/orders/recently_closed');
    };

    getOrderByCode = async (
        code: string,
    ): Promise<BaseResponse<ExtendedOrderFullDTO>> => {
        return await this.get(`/admin/orders/order/${code}`);
    };

    updateDeliveryAddress = async (
        payload: UpdateOrderDeliveryAddressDTO,
    ): Promise<BaseResponse<Order>> => {
        return await this.post(
            `/admin/orders/update_delivery_address`,
            payload,
        );
    };

    updateOrderStatus = async (
        payload: UpdateOrderStatusDTO,
    ): Promise<BaseResponse<Order>> => {
        return await this.post(`/admin/orders/update_status`, payload);
    };

    getCustomerProfile = async (
        id: number,
    ): Promise<BaseResponse<CustomerProfileResponse>> => {
        return await this.get(`/admin/customers/customer/${id}`);
    };

    addManualPoints = async (
        dto: AddManualPointsDTO,
    ): Promise<BaseResponse<Customer>> => {
        return await this.post(`/admin/points/add`, dto);
    };

    consumePoints = async (
        dto: ConsumePointsDTO,
    ): Promise<BaseResponse<Customer>> => {
        return await this.post(`/admin/points/consume`, dto);
    };

    rollbackPoints = async (
        dto: ConsumePointsDTO,
    ): Promise<BaseResponse<Customer>> => {
        return await this.post(`/admin/points/rollback`, dto);
    };

    searchCustomers = async (
        field: string,
        query: string,
        page: number = 0,
    ): Promise<BaseResponse<Customer[]>> => {
        return await this.get(
            `/admin/customers/search?field=${encodeURIComponent(field)}&query=${encodeURIComponent(query)}&page=${page}`,
        );
    };
}
