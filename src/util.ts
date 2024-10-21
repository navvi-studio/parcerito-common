import {
    OrderProduct,
    OrderProductAddonDTO,
    OrderProductDTO,
    ProductAddonRelationshipFullDTO,
    ProductAddonSelectionGroupFullDTO,
    ProductSelectionPresetFullDTO,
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
            const price = getUnitPrice(addon);
            return acc + quantity * price;
        }, 0);

        return acc + groupPrice;
    }, preset.product.price);
};

export const calculatePrice = (
    preset: ProductSelectionPresetFullDTO,
    orderProductData?: OrderProductDTO,
    addonFilter: (addon: OrderProductAddonDTO) => boolean = () => true,
): number => {
    // Combine order data addons and only missing addons from the preset
    const allAddons = [
        ...(orderProductData?.addons || []),
        ...preset.product.selection_groups
            .flatMap((group) =>
                group.addons.filter(
                    (addon) =>
                        !(orderProductData?.addons || []).some(
                            (orderAddon) =>
                                orderAddon.addon_id ===
                                addon.product_relationship_id,
                        ),
                ),
            )
            .map((addon) => ({
                addon_id: addon.product_relationship_id,
                quantity: getQuantity(addon, preset),
            })),
    ];

    return (
        allAddons.filter(addonFilter).reduce((acc, simpleAddon) => {
            const group = preset.product.selection_groups.find((g) =>
                g.addons
                    .map((a) => a.product_relationship_id)
                    .includes(simpleAddon.addon_id),
            );

            const addonData = group?.addons.find(
                (a) => a.product_relationship_id === simpleAddon.addon_id,
            );

            if (!addonData) throw new Error('Addon not found');

            const unitPrice = getUnitPrice(addonData);
            let pricedQuantity = simpleAddon.quantity;
            if (addonData.included_quantity > 0) {
                pricedQuantity -= addonData.included_quantity;
                pricedQuantity = Math.max(0, pricedQuantity);
            }

            return acc + pricedQuantity * unitPrice;
        }, preset.product.price) * (orderProductData?.quantity || 1)
    );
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
        (value) => value.addon_id === addon.product_relationship_id,
    );
    return presetValue?.quantity || addon.default_quantity;
};

export const getUnitPrice = (
    addon: ProductAddonRelationshipFullDTO,
): number => {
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
