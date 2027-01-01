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
    ProductWithMedia,
    Media,
    PatchProductDto,
    Product,
    EditorSelectionGroupDTO,
    ProductCatalog,
    ProductEditorDTO,
    ProductListDTO,
    ProductListFilter,
    SaveProductEditorDTO,
    PromotionDTO,
    PromotionProductDTO,
    SavePromotionDTO,
} from '../models';
import { APIClient, BaseResponse } from './apiClient';

export class PrivateAPIClient extends APIClient {
    API_ENDPOINT = 'https://parcerito-dev.navvi.studio/api/v1';

    constructor(API_ENDPOINT?: string) {
        super();
        if (API_ENDPOINT) this.API_ENDPOINT = API_ENDPOINT;
    }

    login = async (
        username: string,
        password: string,
        firebase_token?: string,
    ): Promise<BaseResponse<StaffLoginResponseDto>> => {
        return await this.post('/admin/auth/login', {
            username,
            password,
            firebase_token,
        });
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

    getProducts = async (
        skip: number = 0,
        take: number = 25,
        query?: string,
    ): Promise<BaseResponse<ProductWithMedia[]>> => {
        let url = `/admin/products?skip=${skip}&take=${take}`;
        if (query) {
            url += `&query=${encodeURIComponent(query)}`;
        }
        return await this.get(url);
    };

    getAllMedia = async (
        skip: number = 0,
        take: number = 25,
        query?: string,
    ): Promise<BaseResponse<Media[]>> => {
        let url = `/admin/media?skip=${skip}&take=${take}`;
        if (query) {
            url += `&query=${encodeURIComponent(query)}`;
        }
        return this.get(url);
    };

    uploadMedia = async (file: File): Promise<BaseResponse<Media>> => {
        const formData = new FormData();
        formData.append('file', file);
        return await this.request(`/admin/media`, 'POST', formData, {
            Authorization: `Bearer ${await this.tokenAccessor()}`,
        });
    };

    patchProduct = async (
        product_id: number,
        data: PatchProductDto,
    ): Promise<BaseResponse<Product>> => {
        return await this.patch(`/admin/products/${product_id}`, data);
    };

    listProducts = async (
        skip: number = 0,
        take: number = 25,
        query?: string,
        filter: ProductListFilter = 'all',
    ): Promise<BaseResponse<ProductListDTO>> => {
        let url = `/admin/products/list?skip=${skip}&take=${take}&filter=${filter}`;
        if (query) {
            url += `&query=${encodeURIComponent(query)}`;
        }
        return await this.get(url);
    };

    getAllCatalogs = async (): Promise<BaseResponse<ProductCatalog[]>> => {
        return await this.get('/admin/products/catalogs');
    };

    getSelectionGroups = async (): Promise<
        BaseResponse<EditorSelectionGroupDTO[]>
    > => {
        return await this.get('/admin/products/selection_groups');
    };

    getEditorProduct = async (
        product_id: number,
    ): Promise<BaseResponse<ProductEditorDTO>> => {
        return await this.get(`/admin/products/${product_id}/editor`);
    };

    createEditorProduct = async (
        data: SaveProductEditorDTO,
    ): Promise<BaseResponse<ProductEditorDTO>> => {
        return await this.post('/admin/products/editor', data);
    };

    saveEditorProduct = async (
        product_id: number,
        data: SaveProductEditorDTO,
    ): Promise<BaseResponse<ProductEditorDTO>> => {
        return await this.put(`/admin/products/${product_id}/editor`, data);
    };

    getPromotions = async (): Promise<BaseResponse<PromotionDTO[]>> => {
        return await this.get('/admin/promotions');
    };

    getPromotionProducts = async (): Promise<
        BaseResponse<PromotionProductDTO[]>
    > => {
        return await this.get('/admin/promotions/products');
    };

    getPromotion = async (
        discount_id: number,
    ): Promise<BaseResponse<PromotionDTO>> => {
        return await this.get(`/admin/promotions/${discount_id}`);
    };

    createPromotion = async (
        data: SavePromotionDTO,
    ): Promise<BaseResponse<PromotionDTO>> => {
        return await this.post('/admin/promotions', data);
    };

    savePromotion = async (
        discount_id: number,
        data: SavePromotionDTO,
    ): Promise<BaseResponse<PromotionDTO>> => {
        return await this.put(`/admin/promotions/${discount_id}`, data);
    };

    deletePromotion = async (
        discount_id: number,
    ): Promise<BaseResponse<{ success: boolean }>> => {
        return await this.delete(`/admin/promotions/${discount_id}`);
    };

    deactivateUser = async (
        user_id: number,
    ): Promise<BaseResponse<StaffUser>> => {
        return await this.post(`/admin/auth/deactivate_user`, { user_id });
    };
}
