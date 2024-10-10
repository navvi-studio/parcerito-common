import {
    ProductAddonRelationshipFullDTO,
    ProductSelectionPreset,
    ProductSelectionPresetFullDTO,
    ProductSelectionPresetValue,
} from './models';

export const isNull = (value?: number): boolean => {
    return value === null || value === undefined;
};

export const numberToCurrency = (
    value: number,
    currency: string = 'USD',
): string => {
    return new Intl.NumberFormat('en-US', {
        style: 'currency',
        currency: currency,
    }).format(value);
};

export const calculatePresetPrice = (
    preset: ProductSelectionPresetFullDTO,
): number => {
    return preset.product.selection_groups.reduce((acc, group) => {
        const groupPrice = group.addons.reduce((acc, addon) => {
            const quantity = getQuantity(addon, preset);
            const price = addon.override_price || addon.product.price;
            return acc + quantity * price;
        }, 0);

        return acc + groupPrice;
    }, preset.product.price);
};

/**
 * Get the quantity of a product addon based on the preset or the default quantity
 *
 * @param addon
 * @param preset
 * @returns
 */
export const getQuantity = (
    addon: ProductAddonRelationshipFullDTO,
    preset?: ProductSelectionPresetFullDTO,
): number => {
    const presetValue = preset?.preset_values.find(
        (value) => value.product_id === addon.product_id,
    );
    return presetValue?.quantity || addon.default_quantity;
};

export const getUnitPrice = (addon: ProductAddonRelationshipFullDTO): number => {
    if (addon.should_override_price) {
        return addon.override_price || 0;
    }
    return addon.product.price;
};

/**
 * Get the price of a product addon based on the preset or the default price
 *
 * @param addon
 * @param preset
 * @returns
 */
export const calculateAddonPrice = (
    addon: ProductAddonRelationshipFullDTO,
    preset?: ProductSelectionPresetFullDTO,
): number => {
    const quantity = getQuantity(addon, preset);
    const unitPrice = getUnitPrice(addon);
    return unitPrice * quantity;
};
