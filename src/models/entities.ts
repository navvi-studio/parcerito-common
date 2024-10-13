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

export type DeliveryMethod = 'PICKUP' | 'DELIVERY';

export type OrderStatus =
    | 'PENDING'
    | 'CONFIRMED'
    | 'CANCELLED'
    | 'DELIVERING'
    | 'DELIVERED'
    | 'RETURNED';

export type MediaType = 'IMAGE' | 'VIDEO' | 'AUDIO';

export type DocumentType = 'CI' | 'RUC' | 'PP';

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
    document_type: DocumentType;
    document_number: string;
    phone_number: string;
    birth_date?: Date;
    email: string;
    created_at: Date;
    updated_at: Date;
    disabled: boolean;
};

export type UserCredentials = {
    credentials_id: number;
    customer_id: number;
    email: string;
    password: string;
    disabled: boolean;
};

export type UserSession = {
    user_session_id: number;
    customer_id: number;
    credentials_id: number;
    session_token: string;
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
    staff_user_id: number;
    email: string;
    password: string;
    last_login?: Date;
    last_password_change?: Date;
};

export type StaffUserSession = {
    staff_user_session_id: number;
    staff_user_id: number;
    session_token: string;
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
    order: number;
    ind_min_quantity: number;
    ind_max_quantity: number;
    default_quantity: number;
    should_override_price: boolean;
    override_price: number;
    override_compare_at_price: number;
    included_quantity: number;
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
    selection_group_id: number;
    product_id: number;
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
    customer_id: number;
    origin_location_id: number;
    destination_location_id?: number;
    price: number;
    total_price: number;
    tax: number;
    delivery_fee?: number;
    delivery_method: DeliveryMethod;
    status: OrderStatus;
    created_at: Date;
    updated_at: Date;
};

export type OrderProduct = {
    order_product_id: number;
    order_id: number;
    product_id: number;
    name: string;
    total_price: number;
    quantity: number;
    sku: string;
    instructions?: string;
};

export type OrderProductAddon = {
    order_product_addon_id: number;
    order_product_id: number;
    product_id: number;
    total_price: number;
    tax: number;
    quantity: number;
};

export type Media = {
    media_id: number;
    url: string;
    type: MediaType;
    hash: string;
    created_at: Date;
    updated_at: Date;
};
