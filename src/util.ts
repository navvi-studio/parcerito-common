import {
    ProductAddonRelationshipFullDTO,
    ProductSelectionPreset,
    ProductSelectionPresetFullDTO,
    ProductSelectionPresetValue,
} from './models';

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
            const quantity = getDefaultQuantity(addon, preset.preset_values);
            const price = addon.override_price || addon.product.price;
            return acc + (quantity * price);
        }, 0);

        return acc + groupPrice;
    }, preset.product.price);
};

const getDefaultQuantity = (addon: ProductAddonRelationshipFullDTO, preset_values: ProductSelectionPresetValue[]) => {
    const presetValue = preset_values.find((value) => value.product_id === addon.product_id);
    return presetValue?.quantity || addon.default_quantity;
}