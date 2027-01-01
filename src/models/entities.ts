export type DataType =
    | 'STRING'
    | 'NUMBER'
    | 'INTEGER'
    | 'DOUBLE'
    | 'DATE'
    | 'TIME'
    | 'DATETIME'
    | 'BOOLEAN';

export type ProductStatus = 'RELEASED' | 'DRAFT' | 'ARCHIVED';

export type ProductCatalogStatus = 'RELEASED' | 'DRAFT' | 'ARCHIVED';

export type ProductAddonSelectionGroupType =
    | 'RADIO'
    | 'CHECKBOX'
    | 'COMBINED_QUANTITY'
    | 'INDIVIDUAL_QUANTITY';

export type DeliveryMethod = 'PICKUP' | 'DELIVERY' | 'TABLE';

export type OrderStatus =
    | 'PENDING'
    | 'MISSING_INFO'
    | 'PAYMENT_PENDING'
    | 'CONFIRMED'
    | 'PREPARING'
    | 'READY'
    | 'DELIVERING'
    | 'DELIVERED'
    | 'CANCELLED'
    | 'RETURNED';

export type MediaType = 'IMAGE' | 'VIDEO' | 'AUDIO';

export type PointsTransactionReason = 'PURCHASE' | 'REFUND' | 'PROMOTION';

export type PointsTransactionSource = 'AUTOMATIC' | 'MANUAL';

export type DocumentType = 'CI' | 'RUC' | 'PP';

export type DiscountType = 'BOGO' | 'PERCENTAGE';

export type SystemParameter = {
    system_parameter_id: number;
    code: string;
    name: string;
    value: string;
    description: string;
    created_at: Date;
    updated_at: Date;
};

export type DataDictionary = {
    data_dictionary_id: number;
    code: string;
    name: string;
    type: DataType;
    description: string;
    created_at: Date;
    updated_at: Date;
};

export type DataDictionaryItem = {
    data_dictionary_item_id: number;
    data_dictionary_id: number;
    key: string;
    value: string;
    description: string;
    created_at: Date;
    updated_at: Date;
};

export type Customer = {
    customer_id: number;
    name: string;
    lastname: string;
    document_type?: DocumentType;
    document_number?: string;
    phone_number: string;
    birth_date?: Date;
    email: string;
    created_at: Date;
    updated_at: Date;
    disabled: boolean;
    deleted_at?: Date;
};

export type UserCredentials = {
    credentials_id: number;
    customer_id: number;
    email: string;
    password: string;
    disabled: boolean;
    deleted_at?: Date;
};

export type UserSession = {
    user_session_id: number;
    customer_id: number;
    credentials_id: number;
    session_token: string;
    expo_token?: string;
    created_at: Date;
    expiry: Date;
    invalidated: boolean;
};

export type StaffUser = {
    staff_user_id: number;
    name: string;
    lastname: string;
    document_type: DocumentType;
    document_number: string;
    phone_number: string;
    email: string;
    created_at: Date;
    updated_at: Date;
};

export type StaffUserCredentials = {
    credentials_id: number;
    staff_user_id: number;
    username: string;
    password: string;
    last_login?: Date;
    last_password_change?: Date;
};

export type StaffUserSession = {
    staff_user_session_id: number;
    staff_user_id: number;
    credentials_id: number;
    session_token: string;
    firebase_token?: string;
    created_at: Date;
    expiry: Date;
    invalidated: boolean;
};

export type Product = {
    product_id: number;
    name: string;
    description: string;
    price: number;
    compare_at_price?: number;
    status: ProductStatus;
    created_at: Date;
    created_by_staff_user_id?: number;
    updated_at: Date;
    updated_by_staff_user_id?: number;
    thumbnail_media_id?: number;
    sku: string;
    taxable: boolean;
    track_inventory: boolean;
    out_of_stock: boolean;
    purchaseable: boolean;
    purchaseable_with_points: boolean;
    points_cost: number;
    delivery_fee: number;
    pickup_fee: number;
};

export type ProductCatalog = {
    product_catalog_id: number;
    name: string;
    description: string;
    created_at: Date;
    updated_at: Date;
    status: ProductCatalogStatus;
};

export type ProductAddonSelectionGroup = {
    selection_group_id: number;
    name: string;
    description: string;
    type: ProductAddonSelectionGroupType;
    order: number;
    layout: string;
    primary: boolean;
    show_hint: boolean;
    min_quantity: number;
    max_quantity: number;
    list_order: number;
    created_at: Date;
    updated_at: Date;
};

export type ProductAddonRelationship = {
    product_relationship_id: number;
    product_id: number;
    selection_group_id: number;
    description?: string;
    icon?: string;
    order: number;
    ind_min_quantity: number;
    ind_max_quantity: number;
    default_quantity: number;
    should_override_price: boolean;
    override_name?: string;
    override_price: number;
    override_compare_at_price: number;
    included_quantity: number;
    purchaseable_with_points: boolean;
    should_override_points_cost: boolean;
    override_points_cost: number;
    created_at: Date;
    updated_at: Date;
};

export type ProductSelectionPreset = {
    product_selection_preset_id: number;
    created_at: Date;
    updated_at: Date;
    product_id: number;
};

export type ProductSelectionPresetValue = {
    product_selection_preset_value_id: number;
    product_selection_preset_id: number;
    addon_id: number;
    quantity: number;
    created_at: Date;
    updated_at: Date;
};

export type InventoryItem = {
    sku: string;
    location_id: number;
    quantity: number;
    created_at: Date;
    updated_at: Date;
};

export type InventoryItemChange = {
    inventory_item_change_id: number;
    sku: string;
    location_id: number;
    quantity: number;
    reason: string;
    created_at: Date;
    updated_at: Date;
};

export type Location = {
    location_id: number;
    name: string;
    address: string;
    created_at: Date;
    updated_at: Date;
};

export type Order = {
    order_id: number;
    code: string;
    customer_id: number;
    origin_location_id: number;
    payment_method?: string;
    subtotal: number;
    tax: number;
    tax_rate: number;
    total: number;
    delivery_method_fees: number;
    points_used: number;
    delivery_fee?: number;
    amount_paid: number;
    discount: number;
    delivery_method: DeliveryMethod;
    status: OrderStatus;
    created_at: Date;
    updated_at: Date;
    closed_at?: Date;
    table_number?: string;
};

export type OrderDeliveryAddress = {
    order_address_id: number;
    order_id: number;
    recipient_name: string;
    full_address: string;
    phone_number: string;
    coverage_area: string;
    reference?: string;
    created_at: Date;
    updated_at: Date;
};

export type OrderBillingDetails = {
    order_billing_details_id: number;
    order_id: number;
    name: string;
    document_type: DocumentType;
    document_number: string;
    phone_number: string;
    email: string;
    full_address: string;
    created_at: Date;
    updated_at: Date;
};

export type OrderProduct = {
    order_product_id: number;
    order_id: number;
    product_id: number;
    name: string;
    total_price: number;
    delivery_method_fee: number;
    points_used: number;
    quantity: number;
    sku: string;
    instructions?: string;
};

export type OrderProductAddon = {
    order_product_addon_id: number;
    order_product_id: number;
    addon_id: number;
    product_id: number;
    name: string;
    total_price: number;
    quantity: number;
    using_points: boolean;
};

export type OrderStatusLog = {
    order_status_log_id: number;
    order_id: number;
    previous_status: OrderStatus;
    status: OrderStatus;
    comments?: string;
    created_at: Date;
};

export type Media = {
    media_id: number;
    url: string;
    type: MediaType;
    original_mime_type: string;
    hash: string;
    created_at: Date;
    updated_at: Date;
};

export type Discount = {
    discount_id: number;
    name: string;
    short_name: string;
    label?: string;
    description: string;
    type: DiscountType;
    start_date: Date;
    end_date: Date;
    weekdays: number;
    disabled: boolean;
    created_at: Date;
    updated_at: Date;
};

export type DiscountConditionAddon = {
    condition_id: number;
    discount_id: number;
    product_id: number;
    min_quantity: number;
    max_quantity: number;
    extra_price: number;
    created_at: Date;
    updated_at: Date;
};

export type DiscountTypeBOGO = {
    discount_bogo_id: number;
    discount_id: number;
    quantity: number;
    free_quantity: number;
    limit: number;
    created_at: Date;
    updated_at: Date;
};

export type DiscountTypePercentage = {
    discount_percentage_id: number;
    discount_id: number;
    percentage: number;
    minimum_purchase: number;
    maximum_discount: number;
    apply_to_delivery: boolean;
    apply_to_delivery_methods: boolean;
    apply_to_products: boolean;
    apply_to_other_discounts: boolean;
    created_at: Date;
    updated_at: Date;
};

export type PointsTransaction = {
    points_transaction_id: number;
    customer_id: number;
    points_awarded: number;
    points_remaining: number;
    reason: PointsTransactionReason;
    source: PointsTransactionSource;
    comments?: string;
    created_at: Date;
    updated_at: Date;
};

export type PointConsumptionLog = {
    point_consumption_log_id: number;
    customer_id: number;
    points_consumed: number;
    created_at: Date;
    updated_at: Date;
};

export type Announcement = {
    announcement_id: number;
    title: string;
    content: string;
    send_notification: boolean;
    created_at: Date;
    updated_at: Date;
};

export type NotificationLog = {
    notification_log_id: number;
    title: string;
    content: string;
    recipient_id: number;
    created_at: Date;
    updated_at: Date;
};

export type PasswordResetRequest = {
    request_id: number;
    credentials_id: number;
    token: string;
    send_count: number;
    invalidated: boolean;
    used: boolean;
    valid_until: Date;
    created_at: Date;
    updated_at: Date;
    last_send?: Date;
};

export type Sequence = {
    sequence_id: number;
    code: string;
    next_value: number;
};
