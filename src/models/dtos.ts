import {
    DeliveryMethod,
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
} from '.';

export type RegisterUserDto = {
    name: string;
    lastname: string;
    document_type: DocumentType;
    document_number: string;
    phone_number: string;
    email: string;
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
};

export type ProductCatalogFullDTO = ProductCatalog & {
    product_presets: ProductSelectionPresetFullDTO[];
};

export type OrderProductAddonDTO = {
    addon_id: number; // ProductAddonRelationship
    quantity: number;
};

export type OrderProductDTO = {
    product_id: number;
    quantity: number;
    addons: OrderProductAddonDTO[];
};

export type CreateOrderDto = {
    products: OrderProductDTO[];
    address?: any; // TODO: Create Address DTO
    delivery_method: DeliveryMethod;
};

export type DataDictionaryFullDTO = DataDictionary & {
    data_dictionary_items: DataDictionaryItem[];
};
