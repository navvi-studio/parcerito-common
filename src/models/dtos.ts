import {
    Product,
    ProductAddonRelationship,
    ProductAddonSelectionGroup,
    ProductCatalog,
    ProductSelectionPreset,
    ProductSelectionPresetValue,
    DocumentType,
    DataDictionary,
    DataDictionaryItem,
    Media,
    Discount,
    DiscountConditionAddon,
    DiscountTypeBOGO,
    DiscountTypePercentage,
    OrderProduct,
    OrderProductAddon,
    Order,
    StaffUser,
    StaffUserSession,
    Customer,
    UserSession,
    OrderDeliveryAddress,
    OrderBillingDetails,
    OrderStatus,
    PointsTransactionSource,
    PointsTransactionReason,
    DeliveryMethod,
    ProductStatus,
} from '.';

export type UpdateUserDTO = {
    name: string;
    lastname: string;
    email: string;
    phone_number: string;
    birth_date?: string;
};

export type RegisterUserDto = UpdateUserDTO & {
    document_type?: DocumentType;
    document_number?: string;
    password: string;
};

export type ProductAddonRelationshipFullDTO = ProductAddonRelationship & {
    product: Product;
};

export type ProductAddonSelectionGroupFullDTO = ProductAddonSelectionGroup & {
    addons: ProductAddonRelationshipFullDTO[];
};

export type ProductFullDTO = Product & {
    selection_groups: ProductAddonSelectionGroupFullDTO[];
    thumbnail_media?: Media | null;
};

export type ProductSelectionPresetFullDTO = ProductSelectionPreset & {
    product: ProductFullDTO;
    preset_values: ProductSelectionPresetValue[];
    elegible_discounts: number[];
};

export type ProductCatalogFullDTO = ProductCatalog & {
    product_presets: ProductSelectionPresetFullDTO[];
    available_discounts: ResolvedDiscount[];
};

export type OrderProductAddonDTO = {
    addon_id: number; // ProductAddonRelationship
    quantity: number;
};

export type OrderProductDTO = {
    temp_id: number;
    using_points: boolean;
    product_id: number;
    quantity: number;
    addons: OrderProductAddonDTO[];
    instructions?: string;
};

export type OrderDeliveryAddressDTO = {
    recipient_name: string;
    full_address: string;
    coverage_area: string; // Data dictionary COVERAGE_AREAS
    phone_number: string;
    reference?: string;
};

export type OrderBillingAddressDTO = {
    name: string;
    email: string;
    phone_number: string;
    address: string;
    document_type: DocumentType;
    document_number: string;
};

export type OrderTotal = {
    compare_total: number;
    total: number;
    delivery_method_fees: number;
    delivery_fee: number;
    tax_rate: number;
    tax: number;
    subtotal: number;
    points_used: number;
    product_totals: ProductTotal[];
    applied_product_discounts: AppliedProductDiscount[];
    applied_order_discounts: AppliedOrderDiscount[];
    active_discounts: ResolvedDiscount[];
};

export type ProductTotal = Omit<
    OrderProduct,
    'order_id' | 'order_product_id'
> & {
    temp_id: number;
    order_product_addons: ProductAddonTotal[];
    out_of_stock: boolean;
};

export type ProductAddonTotal = Omit<
    OrderProductAddon,
    'order_product_addon_id' | 'order_product_id'
> & {
    using_points: boolean;
};

export type AppliedProductDiscount = {
    discount_id: number;
    temp_id: number;
    old_price: number;
    new_price: number;
};

export type AppliedOrderDiscount = {
    discount_id: number;
    old_delivery_fee: number;
    new_delivery_fee: number;
    old_delivery_method_fees: number;
    new_delivery_method_fees: number;
};

export type ResolvedBOGO = DiscountTypeBOGO & {
    participants: { product_id: number }[];
};
export type ResolvedPercentage = DiscountTypePercentage & {
    participants: { product_id: number }[];
};
export type ResolvedDiscountData = ResolvedBOGO | ResolvedPercentage | null;

export type ResolvedDiscount = Discount & { data: ResolvedDiscountData };

export type CreateOrderDto = {
    products: OrderProductDTO[];
    delivery_method: DeliveryMethod;
    delivery_address: OrderDeliveryAddressDTO | undefined;
    billing_address: OrderBillingAddressDTO | undefined;
    payment_method?: string; // Data dictionary PAYMENT_METHODS
    table_number?: string;
};

export type OrderFullDTO = Order & {
    order_products: (OrderProduct & {
        order_product_addons: OrderProductAddon[];
    })[];
};

export type ExtendedOrderFullDTO = Order & {
    order_products: (OrderProduct & {
        order_product_addons: OrderProductAddon[];
        product: ProductFullDTO;
    })[];
    customer: Customer;
    delivery_address: OrderDeliveryAddress | null;
    billing_address: OrderBillingDetails | null;
};

export type DataDictionaryFullDTO = DataDictionary & {
    data_dictionary_items: DataDictionaryItem[];
};

export type ConfirmPaymentMethodDTO = {
    order_id: number;
    payment_method: string;
};

export type PointsBalancesResponse = {
    remaining_balance: number;
    current_balance: number;
};

export type PasswordResetRequestDto = {
    email: string;
};

export type ResetPasswordDto = {
    email: string;
    token: string;
    password: string;
};

export type StaffLoginResponseDto = {
    staff_user: StaffUser;
    session: StaffUserSession;
};

export type UserLoginResponseDto = {
    customer: Customer;
    session: UserSession;
};

export type UpdateOrderDTO = {
    order_id: number;
};

export type UpdateOrderDeliveryAddressDTO = UpdateOrderDTO & {
    delivery_address: OrderDeliveryAddressDTO;
    send_notification: boolean;
    update_price: boolean;
};

export type UpdateOrderStatusDTO = UpdateOrderDTO & {
    status: OrderStatus;
    send_notification: boolean;
};

export type CustomerProfileResponse = {
    customer: Customer;
    has_credentials: boolean;
    orders_count: number;
    recent_orders: Order[];
    amounts_spent: {
        total: number;
        delivery_fees: number;
    };
    point_balances: PointsBalancesResponse;
};

export type UserResetPasswordDto = {
    old_password: string;
    new_password: string;
};

export type SetNotificationTokenDto = {
    expo_token?: string;
};

export type AddManualPointsDTO = {
    customer_id: number;
    points: number;
};

export type AddPointsDTO = AddManualPointsDTO & {
    source: PointsTransactionSource;
    reason: PointsTransactionReason;
    comments?: string;
};

export type ConsumePointsDTO = AddManualPointsDTO & {};

export type ProductWithMedia = Product & { thumbnail_media: Media };

export type CreateProductDto = {
    name: string;
    description: string;
    price: number;
    compare_at_price: number;
    status: ProductStatus;
    sku: string;
    delivery_fee: number;
    pickup_fee: number;
    taxable: boolean;
    track_inventory: boolean;
    out_of_stock: boolean;
    purchaseable: boolean;
    purchaseable_with_points: boolean;
    points_cost: number;
    thumbnail_media_id: number;
};

export type PatchProductDto = Partial<CreateProductDto>;

export type ProductListFilter =
    | 'all'
    | 'sellable'
    | 'options'
    | 'out_of_stock';

export type ProductListItemDTO = Product & {
    thumbnail_media: Media | null;
    preset_count: number;
    addon_reference_count: number;
    min_price: number;
    max_price: number;
};

export type ProductListDTO = {
    products: ProductListItemDTO[];
    counts: Record<ProductListFilter, number>;
};

export type EditorSelectionGroupDTO = ProductAddonSelectionGroupFullDTO & {
    // Every product that uses this group
    products: { product_id: number; name: string }[];
};

export type EditorPresetDTO = ProductSelectionPreset & {
    preset_values: ProductSelectionPresetValue[];
    product_catalogs: { product_catalog_id: number }[];
};

export type ProductEditorDTO = Product & {
    thumbnail_media: Media | null;
    created_by: Pick<StaffUser, 'name' | 'lastname'> | null;
    updated_by: Pick<StaffUser, 'name' | 'lastname'> | null;
    selection_groups: EditorSelectionGroupDTO[];
    presets: EditorPresetDTO[];
};

export type SaveProductDataDTO = Pick<
    Product,
    | 'name'
    | 'description'
    | 'sku'
    | 'status'
    | 'price'
    | 'delivery_fee'
    | 'pickup_fee'
    | 'out_of_stock'
    | 'purchaseable'
    | 'purchaseable_with_points'
    | 'points_cost'
> & {
    compare_at_price?: number | null;
    thumbnail_media_id?: number | null;
};

export type SaveAddonDTO = Pick<
    ProductAddonRelationship,
    | 'product_id'
    | 'ind_min_quantity'
    | 'ind_max_quantity'
    | 'default_quantity'
    | 'included_quantity'
    | 'should_override_price'
    | 'override_price'
    | 'override_compare_at_price'
    | 'purchaseable_with_points'
    | 'should_override_points_cost'
    | 'override_points_cost'
> & {
    ref: string; // Identifies the addon in the request, used by the presets
    product_relationship_id?: number;
    override_name?: string | null;
    description?: string | null;
    icon?: string | null;
};

type SelectionGroupContentDTO = Pick<
    ProductAddonSelectionGroup,
    | 'name'
    | 'description'
    | 'type'
    | 'layout'
    | 'order'
    | 'primary'
    | 'show_hint'
    | 'min_quantity'
    | 'max_quantity'
> & { addons: SaveAddonDTO[] };

// keep: link the group without modifying it
// update: modify it for every product that uses it
// copy: leave the original untouched and give the product its own copy
// create: create a new group
export type SaveSelectionGroupDTO =
    | { mode: 'keep'; selection_group_id: number }
    | (SelectionGroupContentDTO & {
          mode: 'update' | 'copy';
          selection_group_id: number;
          updated_at?: string;
      })
    | (SelectionGroupContentDTO & { mode: 'create' });

export type SavePresetDTO = {
    product_selection_preset_id?: number;
    product_catalog_ids: number[];
    values: { addon_ref: string; quantity: number }[];
};

export type SaveProductEditorDTO = {
    updated_at?: string;
    product: SaveProductDataDTO;
    selection_groups: SaveSelectionGroupDTO[];
    presets: SavePresetDTO[];
};

export type PromotionConditionDTO = Pick<
    DiscountConditionAddon,
    'product_id' | 'min_quantity' | 'max_quantity' | 'extra_price'
>;

export type PromotionBOGODTO = Pick<
    DiscountTypeBOGO,
    'quantity' | 'free_quantity' | 'limit'
>;

export type PromotionPercentageDTO = Pick<
    DiscountTypePercentage,
    | 'percentage'
    | 'minimum_purchase'
    | 'maximum_discount'
    | 'apply_to_delivery'
    | 'apply_to_delivery_methods'
    | 'apply_to_products'
    | 'apply_to_other_discounts'
>;

export type SavePromotionDTO = Pick<
    Discount,
    'name' | 'short_name' | 'description' | 'type' | 'weekdays' | 'disabled'
> & {
    label?: string | null;
    start_date: string; // YYYY-MM-DD
    end_date: string; // YYYY-MM-DD, included
    product_ids: number[]; // Empty = all products
    conditions: PromotionConditionDTO[]; // Any of them is enough
    bogo?: PromotionBOGODTO | null;
    percentage?: PromotionPercentageDTO | null;
};

export type PromotionDTO = Omit<SavePromotionDTO, 'conditions'> & {
    discount_id: number;
    conditions: (PromotionConditionDTO & { product: { name: string } })[];
};

export type PromotionProductDTO = {
    product_id: number;
    name: string;
    // Single choice options, with the price of the product when selected
    options: { product_id: number; name: string; price: number }[];
};
