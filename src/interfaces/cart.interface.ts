import type { CART_EVENT_ENUM, ENUM_CUSTOMER_PLACEMENT } from '../enums';
import type { ILoc, ILocBase } from './address.interface';
import type { IEngravingFontOption, IProduct, IProductPresale } from './catalog.interface';
import type { IRetailer } from './retailer.interface';

/**
 * Represents the engraving information for a cart item.
 *
 * @interface ICartItemEngraving
 * @property {boolean} isEngravable - Indicates whether the item is engravable or not.
 * @property {boolean} hasEngraving - Indicates whether the item has engraving or not.
 * @property {number} fee - The fee associated with engraving the item.
 * @property {number} maxCharsPerLine - The maximum number of characters allowed per line for the engraving.
 * @property {number} maxLines - The maximum number of lines allowed for the engraving.
 * @property {string} location - The location or area where the engraving should be placed on the item.
 * @property {string[]} lines - The content of each line of the engraving.
 */
export interface ICartItemEngraving {
  isEngravable: boolean;

  hasEngraving: boolean;

  fee: number;

  maxCharsPerLine: number;

  maxLines: number;

  location: string;

  lines: string[];

  isRequired: boolean;

  /** The font applied to this engraving; absent or null when the retailer offers none. */
  font?: ICartItemEngravingFont | null;

  fonts?: IEngravingFontOption[];
}

/**
 * The engraving font applied to a cart item.
 */
export interface ICartItemEngravingFont {
  key: string;

  name: string;

  /** The chosen font's effective limits: the size's, tightened for this font. */
  maxLines: number;

  maxCharsPerLine: number;
}

/**
 * Personalization sent with a cart item. Engraving text goes in the item's `engravingLines`;
 * set `fontKey` (with `type: 'engraving'`) to pick one of the offered `engraving.fonts`.
 * Without a `fontKey` the lines are engraved without a font; cloud never picks one.
 */
export interface ICartItemPersonalization {
  type: string;

  lines?: string[];

  instructions?: string;

  width?: number;

  height?: number;

  imageUrl?: string;

  fontKey?: string;

  attributes?: Record<string, string | number | boolean | string[]>;
}

/**
 * Represents an item in a gift cart.
 *
 * @interface ICartItemGiftCart
 * @property {string} sender - The sender of the gift.
 * @property {string} message - The message attached to the gift.
 * @property {string[]} recipients - The list of recipients of the gift.
 * @property {string} sendDate - The date when the gift should be sent.
 */
export interface ICartItemGiftCart {
  sender: string;

  message: string;

  recipients: string[];

  sendDate: string;
}

/**
 * Represents the attributes of a cart item.
 * @interface
 */
export interface ICartItemAttributes {
  engraving: ICartItemEngraving;

  personalization?: ICartItemPersonalization | null;

  presale: IProductPresale;

  giftCard: ICartItemGiftCart;
}

/**
 * BOPIS pickup contact and scheduling data attached to a cart item.
 *
 * Required when the item's `fulfillmentId` points to a BOPIS config.
 */
export interface ICartItemBopis {
  firstName?: string;

  lastName?: string;

  email?: string;

  phoneNumber?: string;

  isGift?: boolean;

  scheduledFor?: string;
}

/**
 * Interface representing a cart item.
 * @interface
 */
export interface ICartItem extends Partial<Omit<IProduct, 'attributes'>> {
  id: string;

  retailerId: string;

  fulfillmentId: string;

  parentFulfillmentId?: string;

  variantId: string;

  liquidId: string;

  salsifyGrouping?: string;

  salsifyPid?: string;

  partNumber: string;

  upc: string;

  sku: string;

  name: string;

  brand: string;

  size: string;

  volume: string;

  uom: string;

  abv: string;

  proof: string;

  catPath: string;

  pack: boolean;

  packDesc: string;

  container: string;

  containerType: string;

  quantity: number;

  maxQuantity: number;

  unitPrice: number;

  price: number;

  /**
   * Not used for delivery windows: those are per fulfillment, sent as `deliverySelections` to
   * checkout prepare and read from `ICheckoutFulfillment.deliveryScheduling`.
   */
  scheduledFor: string | Date;

  availableAt: string | Date;

  images: string[];

  mainImage: string;

  /** `pre_sale` for a presale line. On the AccelPay lane a cart can hold one presale's lines beside standard ones. */
  customerPlacement: ENUM_CUSTOMER_PLACEMENT;

  attributes: ICartItemAttributes;

  bopis?: ICartItemBopis;
}

/**
 * Represents the attributes of a promo code in a cart.
 * @interface
 */
export interface ICartAttributesPromoCode {
  value: string;

  discount: number;

  freeDelivery: boolean;

  freeServiceFee: boolean;

  freeShipping: boolean;
}

/**
 * Represents the attributes, amounts, and fees associated with a cart.
 */
export interface ICartAttributesAmountsFees {
  shipping: number;

  onDemand: number;
}

/**
 * Interface representing the attributes, amounts, and discounts for a cart.
 * @interface
 */
export interface ICartAttributesAmountsDiscounts {
  shipping: number;

  onDemand: number;

  engraving: number;

  service: number;

  products: number;
}

/**
 * Represents the attribute amounts of a cart.
 */
export interface ICartAttributesAmounts {
  fees: ICartAttributesAmountsFees;

  discounts: ICartAttributesAmountsDiscounts;
}

/**
 * Represents the attributes of a cart.
 * @interface
 */
export interface ICartAttributes {
  promoCode: ICartAttributesPromoCode;

  amounts: ICartAttributesAmounts;
}

/**
 * Represents a retailer with additional properties related to a cart.
 *
 * @interface ICartRetailer
 * @extends IRetailer
 */
export interface ICartRetailer extends IRetailer {
  platformFee: number;

  engravingFee: number;

  deliveryFee: number;

  shippingFee: number;

  subtotal: number;

  total: number;
}

/**
 * Represents an event related to a shopping cart.
 */
export interface ICartEvent {
  type: CART_EVENT_ENUM;

  message: string;

  items?: Array<Partial<ICartItem>>;
}

/**
 * Interface representing a shopping cart.
 */
export interface ICart {
  id: string;

  quantity: number;

  platformFee: number;

  deliveryFee: number;

  engravingFee: number;

  shippingFee: number;

  discounts: number;

  giftCardTotal: number;

  subtotal: number;

  total: number;

  isPresaleLocked: boolean;

  presaleExpiresAt: string | null;

  createdAt: string | Date;

  updatedAt: string | Date;

  items: ICartItem[];

  loc: ILoc;

  retailers: ICartRetailer[];

  attributes: ICartAttributes;

  events: ICartEvent[];
}

/**
 * Interface representing an item to be updated in the shopping cart.
 */
export interface ICartUpdateItem {
  id?: string;

  partNumber: string;

  sku?: string;

  quantity: number;

  fulfillmentId: string;

  parentFulfillmentId?: string;

  /** The engraving text. `personalization` only adds the font choice. */
  engravingLines?: string[];

  /** `null` clears the current selection. */
  personalization?: ICartItemPersonalization | null;

  /**
   * Not used for delivery windows: those are per fulfillment, sent as `deliverySelections` to
   * checkout prepare. BOPIS pickup time stays in `bopis.scheduledFor`.
   */
  scheduledFor?: string | Date;

  bopis?: ICartItemBopis;
}

/**
 * Represents the parameters for updating a cart.
 * @interface
 */
export interface ICartUpdateParams extends ILocBase {
  id: string;

  /**
   * The lines to add or change. Leave it out to change something else about an existing cart; its
   * lines stay as they are. An empty list is refused. Clearing the promo code still needs items.
   */
  items?: ICartUpdateItem[];

  promoCode?: string;

  /** The storefront can show a free sample. Cloud offers none to a cart that never sent `true`. */
  canShowCartOffers?: boolean;

  /**
   * The campaigns whose free sample the shopper removed, at most 20. They are added to the ones the
   * cart already has, so the newest is enough; a removal cannot be undone.
   */
  dismissedCartOfferIds?: string[];
}
