import {
    Product,
    ProductAddonRelationship,
    ProductAddonSelectionGroup,
} from ".";

export type ProductAddonRelationshipFullDTO = ProductAddonRelationship & {
    product: Product;
};

export type ProductAddonSelectionGroupFullDTO = ProductAddonSelectionGroup & {
    addons: ProductAddonRelationshipFullDTO[];
};

export type ProductFullDTO = Product & {
    selection_groups: ProductAddonSelectionGroupFullDTO[];
};
