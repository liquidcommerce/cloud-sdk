import type { CHECKOUT_EVENT_ENUM, ENUM_CUSTOMER_PLACEMENT } from '../enums';
import type { ICoreParams } from '../types';
import type { IAddress } from './address.interface';
import type { ICartAttributesPromoCode, ICartItemAttributes } from './cart.interface';
import type { ICheckoutDeliveryScheduling, ICheckoutDeliverySelection } from './delivery.interface';
import type { IRetailerExpectation } from './retailer.interface';

/**
 * Represents a customer in a checkout process.
 *
 * Contains information about the customer, including identification,
 * contact details, personal information, and timestamps for profile management.
 *
 * @interface
 * @public
 */
export interface ICheckoutCustomer {
  id?: string;

  email?: string;

  firstName?: string;

  lastName?: string;

  company?: string;

  phone?: string;

  profileImage?: string;

  birthDate?: string;

  createdAt?: Date;

  updatedAt?: Date;
}

/**
 * Represents the base address information for a checkout process.
 *
 * @interface
 */
interface ICheckoutBaseAddress {
  id?: string;

  one?: string;

  two?: string;

  city?: string;

  state?: string;

  zip?: string;

  country?: string;
}

/**
 * Represents the billing address in a checkout process.
 *
 * Combines base address information with customer details.
 *
 * @type
 */
export type ICheckoutBillingAddress = ICheckoutBaseAddress &
  Omit<
    ICheckoutCustomer,
    'birthDate' | 'id' | 'createdAt' | 'hasAgeVerify' | 'updatedAt' | 'profileImage'
  >;

/**
 * Represents the recipient information for gift options during checkout.
 *
 * @interface
 */
export interface ICheckoutGiftOptionsRecipient {
  name?: string;

  email?: string;

  phone?: string;
}

/**
 * Represents the gift options for a checkout process.
 *
 * @interface
 */
export interface ICheckoutGiftOptions {
  message?: string;

  recipient?: ICheckoutGiftOptionsRecipient;
}

/**
 * Represents the marketing preferences for a checkout.
 *
 * @interface
 */
export interface ICheckoutMarketingPreferences {
  canEmail?: boolean;

  canSms?: boolean;
}

/**
 * Represents the delivery tip for a checkout's specific fulfillment method.
 *
 * @interface
 */
export interface ICheckoutDeliveryTip {
  fulfillmentId: string;

  tip: number;
}

/**
 * Represents the delivery instructions for a checkout's specific fulfillment method.
 *
 * @interface
 */
export interface ICheckoutDeliveryInstructions {
  fulfillmentId: string;

  instructions: string;
}

/**
 * Defines the parameters required for preparing a checkout.
 *
 * Extends the ICoreParams interface.
 *
 * @interface
 */
export interface ICheckoutPrepareParams extends ICoreParams {
  cartId?: string;

  token?: string;

  customer?: ICheckoutCustomer | string;

  hasAgeVerify?: boolean;

  shippingAddressTwo?: string;

  /**
   * Billing address information supporting both new and legacy formats.
   */
  billingAddress?: ICheckoutBillingAddress;

  hasSubstitutionPolicy?: boolean;

  isGift?: boolean;

  billingSameAsShipping?: boolean;

  giftOptions?: ICheckoutGiftOptions;

  marketingPreferences?: ICheckoutMarketingPreferences;

  deliveryTips?: ICheckoutDeliveryTip[];

  /**
   * Delivery windows to apply. Absent: keep the windows accepted before. Present: replace them
   * with exactly these; a scheduling fulfillment that is not listed, or `slotId: null`, gets no
   * window (ASAP). At most 50 entries, one per `fulfillmentId`, ids of at most 255 characters.
   *
   * When this field is absent, Cloud keeps the accepted window and does not check it again;
   * ManaShop checks it at completion. When `complete` fails with error `statusCode` 5515 (for
   * example `delivery_window_expired`), send prepare with `deliverySelections` (a new slot,
   * `slotId: null` for ASAP, or `[]` to clear all windows), then complete again. A prepare that
   * sends this field can also fail with 5515, and in one rare case a prepare without it too
   * (Cloud creates a new upstream checkout with the accepted window, which has expired).
   * Recover in the same way. AccelPay checkouts only.
   */
  deliverySelections?: ICheckoutDeliverySelection[];

  /**
   * The fulfillment whose `deliveryScheduling.slots` gets the full window list. Send it when the
   * window picker opens.
   */
  deliverySlotsFulfillmentId?: string;

  deliveryInstructions?: ICheckoutDeliveryInstructions[];

  acceptedAccountCreation?: boolean;

  /**
   * @deprecated Use `deliverySelections` (one window per fulfillment). This checkout-wide value
   * has no effect on delivery windows.
   */
  scheduledDelivery?: string;

  payment?: string;

  promoCode?: string;

  giftCards?: string[];
}

/**
 * Represents total amounts and discounts for a checkout process.
 *
 * @interface
 */
export interface ICheckoutTotalAmountsDiscounts {
  products: number;

  delivery: number;

  shipping: number;

  engraving: number;

  service: number;
}

/**
 * Represents various tax-related amounts in a checkout total.
 *
 * @interface
 */
export interface ICheckoutTotalAmountsTaxes {
  bag: number;

  bottleDeposits: number;

  retailDelivery: number;

  products: number;

  delivery: number;

  shipping: number;
}

/**
 * Represents the details of the total amounts in the checkout process.
 *
 * @interface
 */
export interface ICheckoutTotalAmountsDetails {
  taxes: ICheckoutTotalAmountsTaxes;

  discounts: ICheckoutTotalAmountsDiscounts;
}

/**
 * Represents the total amounts in a checkout process, including fees, discounts, and the final total.
 *
 * @interface
 */
export interface ICheckoutTotalAmounts {
  subtotal: number;

  engraving: number;

  service: number;

  shipping: number;

  delivery: number;

  platform: number;

  discounts: number;

  giftCards: number;

  tax: number;

  tip: number;

  total: number;

  details: ICheckoutTotalAmountsDetails;
}

/**
 * Represents a fulfillment in the checkout process.
 *
 * Extends ICheckoutTotalAmounts.
 *
 * @interface
 */
/**
 * BOPIS pickup contact captured at the fulfillment level.
 *
 * Set when `ICheckoutFulfillment.type === 'bopis'`.
 */
export interface ICheckoutFulfillmentBopisContact {
  firstName: string;

  lastName: string;

  email: string;

  phoneNumber: string;

  isGift: boolean;
}

export interface ICheckoutFulfillment extends ICheckoutTotalAmounts {
  id: string;

  deliveryInstructions: string;

  /**
   * For a scheduled on-demand fulfillment: the delivery window start (ISO-8601 UTC). For BOPIS:
   * the pickup time from the cart item. Cloud always sends an ISO string, and `''` when there is
   * no scheduled time.
   */
  scheduledFor?: string | Date;

  /**
   * The delivery window end from ManaShop (ISO-8601 UTC). Absent when there is no window or the
   * server does not support it. For display, prefer `deliveryScheduling.selectedSlot.end`.
   */
  scheduledUntil?: string;

  /** Present only when the fulfillment supports scheduled delivery. */
  deliveryScheduling?: ICheckoutDeliveryScheduling;

  type: 'shipping' | 'onDemand' | 'bopis';

  expectation: IRetailerExpectation;

  items: string[];

  doesAllowPromos: boolean;

  doesAllowGiftCards: boolean;

  bopisContact?: ICheckoutFulfillmentBopisContact;
}

/**
 * Represents a retailer in the checkout process.
 *
 * Extends ICheckoutTotalAmounts.
 *
 * @interface
 */
export interface ICheckoutRetailer extends ICheckoutTotalAmounts {
  id: string;

  name: string;

  address?: IAddress;

  fulfillments: ICheckoutFulfillment[];
}

/**
 * Represents an item in the checkout process.
 *
 * Contains detailed information about a product in the cart, including identifiers,
 * product details, pricing, quantity, and additional attributes.
 *
 * @interface
 */
export interface ICheckoutItem {
  variantId: string;

  cartItemId: string;

  liquidId: string;

  retailerId: string;

  fulfillmentId: string;

  salsifyPid?: string;

  salsifyGrouping?: string;

  name: string;

  catPath: string;

  volume: string;

  uom: string;

  proof: string;

  abv: string;

  containerType: string;

  container: string;

  size: string;

  pack: boolean;

  packDesc: string;

  mainImage: string;

  brand: string;

  partNumber: string;

  upc: string;

  sku: string;

  price: number;

  unitPrice: number;

  quantity: number;

  tax: number;

  unitTax: number;

  bottleDeposits: number;

  customerPlacement?: ENUM_CUSTOMER_PLACEMENT;

  attributes: ICartItemAttributes;

  bopis?: import('./cart.interface').ICartItemBopis | null;
}

/**
 * Interface representing a gift card utilized during checkout.
 *
 * This interface defines the structure for a gift card,
 * including its code, the amount applied during the transaction,
 * and any remaining balance on the card.
 *
 * Properties:
 * - `code`: The unique code of the gift card used for identification.
 * - `applied`: The amount deducted from the gift card during the current transaction.
 * - `balance`: The remaining balance on the gift card after the applied amount is deducted.
 */
export interface ICheckoutGiftCard {
  code: string;

  applied: number;

  balance: number;
}

/**
 * Interface representing events related to the checkout process.
 * This interface defines the structure for any event emitted or handled
 * during the checkout workflow, including the type of event and its corresponding message.
 *
 * @interface ICheckoutEvents
 * @property {CHECKOUT_EVENT_ENUM} type - The type of the checkout event.
 * @property {string} message - A message providing additional context or details about the event.
 * @property {Array<Partial<ICheckoutItem>>} [items] - An optional array of items associated with the event, providing details about the products involved in the checkout process.
 */
export interface ICheckoutEvents {
  type: CHECKOUT_EVENT_ENUM;

  message: string;

  items?: Array<Partial<ICheckoutItem>>;
}

/**
 * Represents a response object for preparing a checkout process.
 *
 * @interface
 */
export interface ICheckoutPrepareResponse {
  token: string;

  cartId: string;

  customer: ICheckoutCustomer;

  hasAgeVerify: boolean;

  hasSubstitutionPolicy: boolean;

  isGift: boolean;

  createdAt: string;

  updatedAt: string;

  billingSameAsShipping: boolean;

  acceptedAccountCreation?: boolean;

  giftOptions: ICheckoutGiftOptions;

  marketingPreferences: ICheckoutMarketingPreferences;

  shippingAddress: IAddress;

  /**
   * Billing address information supporting both new and legacy formats.
   */
  billingAddress: ICheckoutBillingAddress;

  amounts: ICheckoutTotalAmounts;

  items: ICheckoutItem[];

  retailers: ICheckoutRetailer[];

  payment?: string;

  giftCards: ICheckoutGiftCard[];

  events: ICheckoutEvents[];

  promoCode: ICartAttributesPromoCode;

  isInternationalAllowed: boolean;

  /** Copied from the cart: the presale lock and when it lapses. */
  isPresaleLocked?: boolean;

  presaleExpiresAt?: string | null;
}

/**
 * Represents the parameters required for completing a checkout process.
 *
 * Extends ICoreParams.
 *
 * @interface
 */
export interface ICheckoutCompleteParams extends ICoreParams {
  token: string;

  payment: string;

  /**
   * Send `true` only from a page that runs the bank's authentication step (3D Secure) with
   * `LiquidCommercePaymentElement(...).authenticatePayment`. A payment that needs the step is then
   * kept open and `complete` rejects with `statusCode` 8104 and `data` of
   * {@link ICheckoutPaymentAuthentication}, instead of failing. A kept payment holds the shopper's
   * card until `complete` is called again or it is released, about an hour later.
   */
  canAuthenticatePayment?: boolean;

  /**
   * Optional on the call that follows the authentication step: the `intentId` of the 8104 answer.
   * The checkout token alone is enough to resume the payment.
   */
  authenticatedIntentId?: string;
}

/**
 * The `data` of the error `checkout.complete` rejects with when the payment waits on the bank's
 * authentication step. Read it with `checkout.paymentAuthentication(error)`.
 *
 * @interface
 */
export interface ICheckoutPaymentAuthentication {
  clientSecret: string;

  intentId: string;
}

/**
 * Represents the response object after completing the checkout process.
 *
 * @interface
 */
export interface ICheckoutCompleteResponse {
  order: {
    legacyOrderNumber: string;

    referenceId: string;
  };
}
