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
    ExtendedOrderFullDTO,
    UserResetPasswordDto,
    UpdateUserDTO,
    DeliveryMethod,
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
        expo_token?: string,
    ): Promise<BaseResponse<UserLoginResponseDto>> => {
        return await this.post('/auth/login', { email, password, expo_token });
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
        deliveryMethod?: DeliveryMethod,
    ): Promise<BaseResponse<OrderTotal>> => {
        let url = '/orders/calculate_order_total';
        if (deliveryMethod) {
            url += '?method=' + deliveryMethod;
        }
        return await this.post(url, payload);
    };

    confirmPaymentMethod = async (
        payload: ConfirmPaymentMethodDTO,
    ): Promise<BaseResponse<Order>> => {
        return await this.post(`/orders/confirm_payment_method`, payload);
    };

    getOrders = async (): Promise<BaseResponse<ExtendedOrderFullDTO[]>> => {
        return await this.get('/orders');
    };

    getCustomerOrder = async (
        order_id: number,
    ): Promise<BaseResponse<ExtendedOrderFullDTO>> => {
        return await this.get('/orders/order/' + order_id);
    };

    getPoints = async (): Promise<BaseResponse<PointsBalancesResponse>> => {
        return await this.get('/points');
    };

    setNotificationToken = async (token: string): Promise<BaseResponse<{}>> => {
        return await this.post('/notifications/token', { token });
    };

    userChangePassword = async (
        payload: UserResetPasswordDto,
    ): Promise<BaseResponse<{}>> => {
        return await this.post('/auth/user_reset_password', payload);
    };

    updateCustomerDetails = async (
        payload: UpdateUserDTO,
    ): Promise<BaseResponse<Customer>> => {
        return await this.post('/customers/update', payload);
    };
}
