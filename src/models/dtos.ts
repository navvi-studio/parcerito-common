import {
    Product,
    ProductAddonRelationship,
    ProductAddonSelectionGroup,
    ProductCatalog,
    ProductSelectionPreset,
    ProductSelectionPresetValue,
} from '.';

export type ProductAddonRelationshipFullDTO = ProductAddonRelationship & {
    product: Product;
};

export type ProductAddonSelectionGroupFullDTO = ProductAddonSelectionGroup & {
    addons: ProductAddonRelationshipFullDTO[];
};

export type ProductFullDTO = Product & {
    selection_groups: ProductAddonSelectionGroupFullDTO[];
};

export type ProductSelectionPresetFullDTO = ProductSelectionPreset & {
    product: ProductFullDTO;
    preset_values: ProductSelectionPresetValue[];
};

export type ProductCatalogFullDTO = ProductCatalog & {
    product_presets: ProductSelectionPresetFullDTO[];
};
