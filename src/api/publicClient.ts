import {
    CreateOrderDto,
    RegisterUserDto,
    OrderProductDTO,
    Product,
    ProductCatalog,
    ProductCatalogFullDTO,
    SystemParameter,
    Customer,
    DataDictionaryFullDTO,
    OrderTotal,
    ConfirmPaymentMethodDTO,
    Order,
    OrderFullDTO,
    PointsBalancesResponse,
    UserLoginResponseDto,
    ResetPasswordDto,
    UpdateOrderDeliveryAddressDTO,
    UpdateOrderStatusDTO,
} from '../models';
import { APIClient, BaseResponse } from './apiClient';
import { ProductFullDTO } from '../models';

export class PublicAPIClient extends APIClient {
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

    register = async (dto: RegisterUserDto) => {
        return await this.post('/auth/register', dto);
    };

    login = async (
        email: string,
        password: string,
    ): Promise<BaseResponse<UserLoginResponseDto>> => {
        return await this.post('/auth/login', { email, password });
    };

    requestPasswordReset = async (email: string): Promise<BaseResponse<{}>> => {
        return await this.post('/auth/request_password_reset', { email });
    };

    resetPassword = async (
        dto: ResetPasswordDto,
    ): Promise<BaseResponse<{}>> => {
        return await this.post('/auth/reset_password', dto);
    };

    getMe = async (): Promise<BaseResponse<Customer>> => {
        return await this.get('/customers/me');
    };

    sendQrAuth = async (): Promise<BaseResponse<{}>> => {
        return await this.get('/qr-auth/send');
    };

    getProducts = async (): Promise<BaseResponse<Product[]>> => {
        return await this.get('/products');
    };

    getProduct = async (id: number): Promise<BaseResponse<ProductFullDTO>> => {
        return await this.get(`/products/${id}`);
    };

    getCatalog = async (
        id: number,
    ): Promise<BaseResponse<ProductCatalogFullDTO>> => {
        return await this.get(`/products/catalogs/${id}`);
    };

    getCatalogs = async (): Promise<BaseResponse<ProductCatalog[]>> => {
        return await this.get('/products/catalogs');
    };

    getParameters = async (): Promise<BaseResponse<SystemParameter[]>> => {
        return await this.get('/system/parameters');
    };

    getParameter = async (
        code: string,
    ): Promise<BaseResponse<SystemParameter>> => {
        return await this.get(`/system/parameters/${code}`);
    };

    getDataDictionaries = async (): Promise<
        BaseResponse<DataDictionaryFullDTO[]>
    > => {
        return await this.get('/datadict');
    };

    createOrder = async (
        payload: CreateOrderDto,
    ): Promise<BaseResponse<any>> => {
        return await this.post('/orders', payload);
    };

    calculateOrderTotal = async (
        payload: OrderProductDTO[],
    ): Promise<BaseResponse<OrderTotal>> => {
        return await this.post('/orders/calculate_order_total', payload);
    };

    confirmPaymentMethod = async (
        payload: ConfirmPaymentMethodDTO,
    ): Promise<BaseResponse<Order>> => {
        return await this.post(`/orders/confirm_payment_method`, payload);
    };

    getOrders = async (): Promise<BaseResponse<OrderFullDTO[]>> => {
        return await this.get('/orders');
    };

    getPoints = async (): Promise<BaseResponse<PointsBalancesResponse>> => {
        return await this.get('/points');
    };

    updateDeliveryAddress = async (
        payload: UpdateOrderDeliveryAddressDTO,
    ): Promise<BaseResponse<Order>> => {
        return await this.post(`/orders/update_delivery_address`, payload);
    };

    updateOrderStatus = async (
        payload: UpdateOrderStatusDTO,
    ): Promise<BaseResponse<Order>> => {
        return await this.post(`/orders/update_status`, payload);
    };
}
