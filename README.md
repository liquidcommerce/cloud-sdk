<p align="start">
  <img 
    src="https://storage.googleapis.com/liquid-platform/repo_lc_dark.webp" 
    alt="LiquidCommerce Logo" 
    style="max-width: 70%; height: auto;" 
  />
</p>

# LiquidCommerce Cloud SDK

The LiquidCommerce Cloud SDK provides an easy way to interact with our APIs through a server-side SDK for Node.js and Web JS script.

## Table of Contents

- [Installation](#installation)
- [Configuration](#configuration)
  - [API Key Authentication](#api-key-authentication)
  - [Order API Authentication](#order-api-authentication)
- [Services & Usage](#services-and-usage)
  - [Address](#address)
  - [Catalog](#catalog)
  - [Cart](#cart)
  - [User](#user)
  - [Payment Element](#payment-element)
  - [Legacy Payment](#legacy-payment)
  - [Checkout](#checkout)
  - [Orders](#orders)
  - [Webhook](#webhook)
- [Response Types](#response-types)
- [Error Handling](#error-handling)
- [Documentation](#documentation)

## Installation

Install the package with:

```sh
npm install @liquidcommerce/cloud-sdk
# or
yarn add @liquidcommerce/cloud-sdk
# or
pnpm add @liquidcommerce/cloud-sdk
```

## Configuration

### API Key Authentication

The LiquidCommerce API Key Authentication provides a secure method to obtain an access token for all other API calls to LiquidCommerce Services.

Example using LiquidCommerce client:

```typescript
// The SDK automatically handles authentication
const client = await LiquidCommerce('YOUR_LIQUIDCOMMERCE_API_KEY', {
  googlePlacesApiKey: 'YOUR_GOOGLE_PLACES_API_KEY', // Required for address services
  env: LIQUID_COMMERCE_ENV.STAGE, // or PROD
});
```

[Click Here For Manual Authentication](https://docs.liquidcommerce.cloud/authentication-api-integration/get-access-token)

### Order API Authentication

LiquidCommerce provides a separate authentication mechanism for Order API endpoints. The Order client uses Basic Authentication with a username and password.

Example using LiquidCommerceOrders client:

```typescript
const orderClient = await LiquidCommerceOrders({
  userID: 'YOUR_ORDER_API_USER_ID',
  password: 'YOUR_ORDER_API_PASSWORD',
  env: LIQUID_COMMERCE_ENV.STAGE, // or PROD
});
```

[Click Here For Manual Authentication](https://docs.liquidcommerce.cloud/services/orders-api/authentication)

Note: Order authentication credentials are required to access Order API. The SDK will return appropriate authentication errors if these credentials are missing or invalid.

## Response Types

All API responses follow a consistent structure:

```typescript
interface ApiResponse<T> {
  statusCode: number;
  message: string;
  metadata: {
    languages: string[];
    timestamp: number;
    timezone: string;
    requestId: string;
    path: string;
    version: string;
  };
  data?: T; // Present in responses with data
}
```

## Services and Usage

### Auth

While the SDK handles authentication automatically, you can also manually retrieve the authentication details:

```typescript
// Manually retrieve authentication details
try {
  const authDetails = await client.auth();
  console.log('Access Token:', authDetails.token);
  console.log('Expires In:', authDetails.exp);
} catch (error) {
  console.error('Failed to get auth details:', error);
}
```

### Address

Services for address validation and lookup:

```typescript
// Address autocompletion
const autocompleteResponse = await client.address.autocomplete({
  input: '100 Madison Ave, New York',
});

// Response type: IApiResponseWithData<IAddressAutocompleteResult[]>
// {
//   id: string;
//   description: string;
// }

// Get detailed address information
const detailsResponse = await client.address.details({
  id: 'ChIJd8BlQ2BZwokRjMKtTjMezRw',
});

// Response type: IApiResponseWithData<IAddressDetailsResult>
// {
//   formattedAddress: string;
//   coords: {
//     lat: number;
//     long: number;
//   }
//   address: {
//     one: string,
//     two: string,
//     city": string,
//     state: string,
//     zip: string,
//     country: "US"
//   }
// }

// Reverse geocode coordinates, e.g. the browser's location, into addresses
const reverseResponse = await client.address.reverseGeocode({
  lat: 40.7384,
  long: -73.9937,
});

// Geocode free-text input
const geocodeResponse = await client.address.geocode({
  address: '100 6th Avenue, New York, NY 10013',
  components: 'country:US', // optional Google component filter
});

// Response type (both): IApiResponseWithData<IAddressGeocodeResult>
// {
//   status: string;  // Google's own: 'OK', 'ZERO_RESULTS', 'REQUEST_DENIED', ...
//   results: Array<{
//     placeId: string;  // pass to address.details for the normalized address
//     formattedAddress: string;
//     types: string[];  // e.g. 'street_address', 'premise', 'route'
//     partialMatch: boolean;
//     addressComponents: Array<{ longName: string; shortName: string; types: string[] }>;
//     location?: { lat: number; long: number } | null;
//   }>;
// }
```

### Catalog

Product catalog search and availability services:

```typescript
// Check product availability
const availabilityResponse = await client.catalog.availability({
  upcs: ['123456789012', '210987654321'], // UPC codes
  grouping: ['group1', 'group2'], // Optional group identifiers
  ids: ['id1', 'id2'], // Optional product IDs
  loc: {
    address: {
      one: '123 Main St',
      city: 'New York',
      state: 'NY',
      zip: '10001',
    },
  },
  shouldShowOffHours: true,
});

// Search catalog with filters
const searchResponse = await client.catalog.search({
  search: 'whiskey',
  // Requires a complete loc.address. When false or omitted, legacy ordering is used.
  deliveryFirst: true,
  pageToken: '',
  entity: '',
  page: 1,
  perPage: 20,
  orderBy: ENUM_ORDER_BY.PRICE,
  orderDirection: ENUM_NAVIGATION_ORDER_DIRECTION_TYPE.ASC,
  filters: [
    {
      key: ENUM_FILTER_KEYS.CATEGORIES,
      values: [ENUM_SPIRITS.WHISKEY],
    },
    {
      key: ENUM_FILTER_KEYS.PRICE,
      values: { min: 2000, max: 10000 }, // Prices in cents
    },
    {
      key: ENUM_FILTER_KEYS.AVAILABILITY,
      values: ENUM_AVAILABILITY_VALUE.IN_STOCK,
    },
  ],
  loc: {
    address: {
      one: '123 Main St',
      city: 'New York',
      state: 'NY',
      zip: '10001',
      country: 'US',
    },
  },
});

// Search-as-you-type suggestions (cheap per-keystroke endpoint; no facets,
// availability or price — only the final token is prefix-matched)
const suggestions = await client.catalog.autocomplete({
  term: 'hendricks oasi',
  limit: 8, // 1–25, defaults to 10
});
// suggestions.data: [{ itemType: 'catalog', grouping: '...', name: "Hendrick's Oasium Gin", image?: '...' }]

// Enumerate every product in your own catalog — for building a sitemap.
// The partner comes from the API key, so there is no partner argument.
for await (const product of client.catalog.iterateProducts()) {
  console.log(product.grouping, product.upc); // upc is zero-padded: use it verbatim
}

// Or page manually. Terminate on `nextCursor`, NOT on an empty `items`:
// products are dropped after a page is read, so a page can be empty and
// still have successors — stopping there truncates the enumeration silently.
// Page manually when you need to resume: `iterateProducts` keeps the cursor
// to itself, so a page that fails mid-walk restarts the whole enumeration.
let cursor: string | undefined;
do {
  const page = await client.catalog.listProducts({ pageSize: 1000, cursor });
  for (const { grouping, upc } of page.data.items) {
    console.log(grouping, upc);
  }
  // counts: { inScope, emitted, droppedNoUpc, droppedUnresolvable }
  // `inScope - emitted` is how many of your products are currently unlinkable.
  console.log(page.data.counts);
  cursor = page.data.nextCursor;
} while (cursor);
```

> The enumeration is availability-blind by design: it lists products whose page
> exists, not products purchasable right now. Products whose barcode does not
> resolve are dropped rather than published as dead URLs, so the total can fall
> short of your assignment count — `counts` reports how many and why.

#### Optional catalog composition capabilities

The SDK client provides `catalog.compose()` and `catalog.createLocationContext()`.
`compose()` assembles product sections for homepages, category pages, or other
discovery experiences through `POST /catalog/compose`. Cloud shares location
resolution, availability, and offer selection across all sections in the request.
These members are optional in `ICatalogMethod` so existing custom catalog/client
implementations and typed mocks remain assignable without adding methods. Callers
using these capabilities must check for them first:

```typescript
if (typeof client.catalog.compose !== 'function') {
  throw new Error('This client does not support catalog composition');
}
const composition = await client.catalog.compose({
  sections: [{ sectionId: 'whiskey', search: 'whiskey', perPage: 12 }],
});
```

Check `createLocationContext` the same way before calling it. Both methods require
the corresponding Cloud endpoints to be deployed. Existing catalog calls and the
`LiquidCommerce()` factory signature are unchanged; upgrading alone does not enable
catalog composition.

### Cart

Shopping cart management:

```typescript
// Create new cart
const newCart = await client.cart.get();

// Retrieve existing cart
const existingCart = await client.cart.get('cart_id', true); // Second parameter for refresh

// Update cart
const updatedCart = await client.cart.update({
  id: 'cart_id',
  items: [
    {
      partNumber: '123456789012_retailer_id', // Required: {UPC}_{retailerId}
      quantity: 2,
      fulfillmentId: 'fulfillment_id',
      engravingLines: ['Line 1', 'Line 2'], // Optional
    },
  ],
  loc: {
    address: {
      one: '123 Main St',
      city: 'New York',
      state: 'NY',
      zip: '10001',
    },
  },
  promoCode: 'DISCOUNT10', // Optional
  giftCards: ['GC123456'], // Optional
});

// Change something other than the lines: leave `items` out and the cart keeps them.
// Clearing a promo code (`promoCode: ''`) still needs `items`.
await client.cart.update({ id: 'cart_id', promoCode: 'DISCOUNT10' });
```

#### Presale Items

A presale line has `customerPlacement: 'pre_sale'` (`ENUM_CUSTOMER_PLACEMENT.PRE_SALE`) and its
terms in `attributes.presale`; show `attributes.presale.estimatedShipBy` as its ship date. Adding it
reserves the presale for a fixed time: `isPresaleLocked` and `presaleExpiresAt` on the cart and on
the prepared checkout. Editing the cart does not extend it. When it lapses, the next cart update
drops the presale line with a `PresaleExpired` event and keeps the other lines; adding the presale
again starts a new reservation. `PresaleExpired` also drops the line when the presale's purchase
window closes, so do not read every one as a lapsed reservation.

`attributes.presale.checkoutFlow` (`ENUM_PRESALE_CHECKOUT_FLOW`) says how to sell the presale:
`checkout` sends the shopper straight to checkout with it, `cart` adds it to the cart like any other
product. It is set per presale and absent means `checkout`. Cloud always sends `checkout` for
partners not on AccelPay checkout, whose carts refuse a presale beside other items. It is a display
choice: on AccelPay checkout the cart accepts the presale either way.

On the AccelPay lane a cart holds one presale's lines beside regular items, and lines of a second
presale are dropped with `PresaleAlreadyInCart`. Otherwise a presale cannot share a cart: the
regular lines are dropped with `PresaleMixedCart`.

How checkout reports these is under [Presale Checkout](#presale-checkout).

### User

User profile and preferences management:

```typescript
// Create/update user session
const userSession = await client.user.session({
  email: 'user@example.com',
  firstName: 'John',
  lastName: 'Smith',
  phone: '2125551234',
  company: 'Company Inc',
  profileImage: 'https://...',
  birthDate: '1990-01-01',
  id: 'user_id', // Existing user identifier (for updates only), email becomes optional
});

// Fetch user by ID or email
const userData = await client.user.fetch('user_id_or_email');

// Address management
const newAddress = await client.user.addAddress({
  userId: 'user_id',
  placesId: 'google_places_id', // Optional if providing address details
  one: '100 Madison St',
  two: 'Apt 4B',
  city: 'New York',
  state: 'NY',
  zip: '10004',
  country: 'US',
  lat: 40.7128, // Optional
  long: -74.006, // Optional
  type: ENUM_ADDRESS_TYPE.SHIPPING,
  isDefault: true,
});

const updatedAddress = await client.user.updateAddress({
  // Same parameters as addAddress
});

// Payment methods
const newPayment = await client.user.addPayment({
  customerId: 'customer_id',
  paymentMethodId: 'payment_method_id',
  isDefault: true,
});

const updatedPayment = await client.user.updatePayment({
  customerId: 'customer_id',
  paymentMethodId: 'payment_method_id',
  isDefault: true, // Required for updates
});

// Data removal
await client.user.purge('user_id_or_email');
await client.user.purgeAddress('address_id');
await client.user.purgePayment('customer_id', 'payment_id');
```

### Payment Element

The Payment Element is a secure and modern UI component for collecting payment details. It simplifies PCI compliance by handling all sensitive information within an iframe.

#### Prerequisites

Before mounting the Payment Element, you must create a payment session. This can be tied to a user, cart, or checkout.

```typescript
// Create a payment session to get a client secret
const paymentSession = await client.user.paymentSession({
  // Optionally link to a cart, checkout, or customer
  // cartId: 'your_cart_id',
  // checkoutToken: 'your_checkout_token',
  // customerId: 'your_customer_id',
  // customerEmail: 'your_customer_id',
});

const { key, secret } = paymentSession.data;
```

#### Integration

1.  **Initialize and Mount**

    The `LiquidCommercePaymentElement` function creates and manages the UI component.

    ```typescript
    // Initialize the payment element
    const paymentElement = LiquidCommercePaymentElement({
      session: {
        key, // Public key from payment session
        secret, // Client secret from payment session
      },
    });

    // Mount the element to a container in your DOM
    await paymentElement.mount({
      elementId: 'payment-element-container',
      appearance: {
        theme: 'night', // 'stripe' | 'night' | 'flat'
      },
      elementOptions: {
        layout: 'tabs', // 'tabs' | 'accordion' | 'auto'
      },
    });
    ```

2.  **Generate a Confirmation Token**

    Once the user has filled out the payment form, create a confirmation token. This token securely represents the payment details.

    ```typescript
    const result = await paymentElement.createConfirmationToken();

    if (result.token) {
      // Token successfully created
      const confirmationToken = result.token;
      // Use this token to complete the checkout or save the payment method
    } else {
      // Handle error
      console.error(result.message);
    }
    ```

3.  **Confirm the Payment Session**

    Use the confirmation token to finalize the payment and retrieve the payment method details.

    ```typescript
    const confirmation = await client.user.confirmPaymentSession(confirmationToken);

    if (confirmation.data) {
      const paymentMethod = confirmation.data;
      // Now you have the payment method ID, card details, etc.
      // e.g., paymentMethod.id, paymentMethod.card.brand
    }
    ```

4.  **Lifecycle Management**

    Properly manage the element's lifecycle to ensure a smooth user experience and resource cleanup.

    ```typescript
    // Listen to events
    paymentElement.subscribe('ready', () => {
      console.log('Payment element is ready.');
    });

    paymentElement.subscribe('change', (event) => {
      // Handle form state changes (e.g., enable/disable submit button)
    });

    // Clean up when the element is no longer needed
    paymentElement.unmount();
    paymentElement.destroy();
    ```

### Legacy Payment

The legacy payment system uses a previous version of our payment integration. For new integrations, we strongly recommend using the [Payment Element](#payment-element) for a more secure and flexible solution.

#### Prerequisites

1.  User Session Creation:

```typescript
// First create or get a user session
const userSession = await client.user.session({
  email: 'user@example.com',
  // ... other user details
});

// The session response includes necessary payment credentials
const { setupIntent, publicKey } = userSession.data.session;
```

#### Payment Element Integration

```typescript
// Initialize payment form using session credentials
await client.payment.mount({
  clientSecret: userSession.data.session.setupIntent, // Required: from session
  key: userSession.data.session.publicKey, // Required: from session
  elementId: 'payment-element-container', // Your DOM element ID
  appearance: {
    theme: 'night', // 'stripe' | 'night' | 'flat'
  },
  elementOptions: {
    layout: 'tabs', // 'tabs' | 'accordion' | 'auto'
  },
});

// Monitor payment element state
client.payment.subscribe('ready', () => {
  // Element is ready to accept input
});

client.payment.subscribe('change', (event) => {
  const { complete, empty, value } = event;
  // Handle validation state changes
});

// Process payment when ready
const tokenResult = await client.payment.generateToken();

// Handle the result
if ('error' in tokenResult) {
  const { type, message, code } = tokenResult.error;
  // type can be: 'validation_error' | 'api_error' | 'client_error' | 'confirm_error'
} else {
  // Use tokenResult.id for checkout completion or saving payment method
  const { id, card } = tokenResult;
}

// Always clean up when done
client.payment.unmount();
client.payment.destroy();
```

#### Security Considerations

1. **PCI Compliance**: The payment element handles card data securely within an iframe, ensuring your application never directly touches sensitive payment information.

2. **Token-Based**: All payment data is tokenized - you only receive secure tokens that can't be used to retrieve the original card details.

3. **Single Use**: Payment tokens are single-use and expire after a short time period.

4. **Domain Validation**: Payment elements will only work on domains that have been pre-registered with your account.

#### Best Practices

1. **Error Handling**: Always implement proper error handling:

```typescript
try {
  const token = await client.payment.generateToken();
  if ('error' in token) {
    switch (token.error.type) {
      case 'validation_error':
        // Handle invalid card data
        break;
      case 'api_error':
        // Handle API/network issues
        break;
      case 'client_error':
        // Handle setup/configuration issues
        break;
      case 'confirm_error':
        // Handle payment confirmation failures
        break;
    }
  }
} catch (error) {
  // Handle unexpected errors
}
```

2. **Cleanup**: Always clean up payment elements when done:

- When navigation away from payment page
- After successful payment
- After failed payment attempt
- Before unmounting payment component

3. **Event Handling**: Monitor element state for better user experience:

```typescript
client.payment.subscribe('change', (event) => {
  // Update UI based on validation state
  const { complete, empty } = event;
  submitButton.disabled = !complete || empty;
});

client.payment.subscribe('loaderror', (event) => {
  // Handle element loading failures
  console.error('Payment element failed:', event.error);
});
```

#### Responsive Design

The payment element automatically adapts to:

- Mobile and desktop viewports
- Right-to-left languages
- Dark/light themes
- Different container sizes

#### Testing Cards

When testing payments in staging environment, use these test cards:

```
// Test Visa Card
Card Number: 4242 4242 4242 4242
Expiry: Any future date
CVC: Any 3 digits
ZIP: Any 5 digits

// Test Mastercard
Card Number: 5555 5555 5555 4444
Expiry: Any future date
CVC: Any 3 digits
ZIP: Any 5 digits

// Example test card usage:
/*
  Card: 4242 4242 4242 4242
  Expiry: 12/29
  CVC: 123
  ZIP: 10001
*/
```

These cards will be accepted in test mode and will simulate successful payments. They should only be used in the staging environment, never in production.

**Important Notes:**

- These cards work only in test/staging environment
- Real cards will be declined in test mode
- Test cards will be declined in production
- All test transactions use simulated funds
- Use test credentials in staging environment
- Never use production credentials in development
- Test all error scenarios
- Verify proper cleanup implementation
- Test on multiple devices and browsers

### Checkout

Checkout process management:

```typescript
// Prepare checkout
const preparedCheckout = await client.checkout.prepare({
  cartId: 'cart_id',
  customer: {
    id: 'customer_id', // Optional
    email: 'customer@example.com',
    firstName: 'John',
    lastName: 'Smith',
    phone: '2125551234',
    birthDate: '1990-01-01',
  },
  hasAgeVerify: true,
  billingAddress: {
    firstName: 'John',
    lastName: 'Smith',
    email: 'billing@example.com',
    phone: '2125551234',
    one: '123 Main St',
    two: 'Apt 4B',
    city: 'New York',
    state: 'NY',
    zip: '10001',
    country: 'US',
  },
  hasSubstitutionPolicy: true,
  isGift: true,
  billingSameAsShipping: false,
  giftOptions: {
    message: 'Happy Birthday!',
    recipient: {
      name: 'Jane Smith',
      email: 'jane@example.com',
      phone: '2125555678',
    },
  },
  marketingPreferences: {
    canEmail: true,
    canSms: true,
  },
  deliveryTips: [
    {
      fulfillmentId: 'fulfillment_id',
      tip: 500, // Amount in cents
    },
  ],
   deliveryInstructions: [
    {
      fulfillmentId: 'fulfillment_id',
      instructions: "", // 250 Max characters
    },
  ],
  acceptedAccountCreation: true,
  promoCode: 'DISCOUNT10', // Optional
  giftCards: ['GC123456'], // Optional
});

// Complete checkout
const completedCheckout = await client.checkout.complete({
  token: preparedCheckout.token,
  payment: 'payment_id',
});
```

#### Scheduled Delivery

Scheduled delivery works on AccelPay checkouts only. An on-demand fulfillment that supports it
has `deliveryScheduling` in the prepare response. Other fulfillments do not have the key.
When `deliveryScheduling.availability.canDeliverNow` is false, this fulfillment needs a window:
send a `slotId` in `deliverySelections` before `complete`, or it fails with 400 (5515)
`delivery_window_required`.

Catalog and cart responses send `deliveryAvailability` only on an on-demand fulfillment whose
store is closed now and can take scheduled orders. See `IRetailerFulfillments.deliveryAvailability`
for the full rule. Checkout then needs a window for that fulfillment; without one, checkout fails
with `delivery_window_required` until the shopper picks one.

```typescript
// A store that is closed now and can schedule, on a catalog or cart fulfillment
// fulfillment.deliveryAvailability = {
//   status: 'available',
//   canDeliverNow: false,
//   canSchedule: true,
//   timezone: 'America/New_York',
//   nextSlot: null, // no time on the product page; checkout gives the windows
//   checkedAt: '2026-10-08T03:00:00.000Z',
// }
```

```typescript
// 1. The window picker opens: ask for the full window list of one fulfillment
const withSlots = await client.checkout.prepare({
  cartId: 'cart_id',
  deliverySlotsFulfillmentId: 'fulfillment_id',
});
// fulfillment.deliveryScheduling = {
//   availability: { status, canDeliverNow, canSchedule, timezone, nextSlot, checkedAt },
//   slots: [{ id, start, end, cutoff }], // cutoff = "Order by" (ManaShop's release time)
//   selectedSlotId: null,
//   selectedSlot: null,
// }

// 2. The shopper picks a window. Send its id back unchanged. The response echoes it in
//    deliveryScheduling.selectedSlotId and deliveryScheduling.selectedSlot.
await client.checkout.prepare({
  cartId: 'cart_id',
  deliverySelections: [{ fulfillmentId: 'fulfillment_id', slotId: slot.id }],
});
```

A slot `id` is opaque: pass it back unchanged and do not parse it. `slots` is a snapshot at the
time of the response. Do not cache it; request it again each time the window picker opens.

`deliverySelections` replaces the earlier selections. Leave it out to keep the accepted window:
Cloud does not check it again, and ManaShop checks it at completion. `slotId: null` means no
window (ASAP).

`deliveryScheduling.selectedSlotId` tells whether a window is held. `selectedSlot` is display
detail and can be `null` while `selectedSlotId` is set; then find the window by its id in `slots`
or `availability.nextSlot`, and do not show ASAP. If it is not there, prepare with
`deliverySlotsFulfillmentId` set to this fulfillment to load the list.

Window errors fail with HTTP 400, body `statusCode` 5515
(`ENUM_CHECKOUT_STATUS_CODE_ERROR.REQUEST_DELIVERY_SELECTION_ERROR`) and one shared `message`.
The reason is in `errors[].code` (`ENUM_CHECKOUT_DELIVERY_ERROR_CODE`), with a per-item `message`:

- `delivery_window_expired`: the order-by time has passed.
- `delivery_window_unavailable`: the window is not offered now.
- `delivery_window_required`: the store cannot deliver now, so this fulfillment needs a window. Open the picker for it.
- `delivery_windows_unsupported`: this checkout cannot take a window at all.
- `delivery_scheduling_not_enabled`: the retailer has not turned on scheduled delivery for this fulfillment.
- `delivery_scheduling_unsupported`: this fulfillment can never take a window (it is not on-demand,
  or the checkout is not an AccelPay checkout), or scheduled delivery is switched off for the
  partner. Send `slotId: null` for it.
- `delivery_selection_invalid`: the selection is malformed, or names a fulfillment that is not
  selected in the checkout.
- `unknown_fulfillment_option`: rare. ManaShop's answer for a fulfillment that is not in its
  checkout; Cloud usually answers `delivery_selection_invalid` first. Handle it the same way.

`multiple_fulfillment_groups` is deprecated and no longer sent: each on-demand fulfillment group
of a cart can take its own window. One store cannot combine a window with another fulfillment in
the same order: that fails with HTTP 400, `statusCode` 5516
(`ENUM_CHECKOUT_STATUS_CODE_ERROR.REQUEST_ONE_FULFILLMENT_PER_RETAILER_ERROR`) and `errors[].code`
`multiple_fulfillment_options_per_store` (`ENUM_CHECKOUT_FULFILLMENT_ERROR_CODE`). Choose ASAP for
that store, or move its items to one fulfillment. A store that is closed now
(`deliveryScheduling.availability.canDeliverNow` false) and has items on another fulfillment gets
5516 too, before a window is picked. ASAP is not possible for that store, so move its items to one
fulfillment.

When `checkout.complete` fails with 5515, or with 5516 for a store that has a window stored, send
`prepare` with `deliverySelections` (a new `slotId`, `slotId: null` for ASAP, or `[]` to clear all
windows), then `complete` again. A prepare that sends `deliverySelections` can also fail with 5515
or 5516. A prepare without it can fail too: with 5516 when a store has items in another
fulfillment and either has a window stored or is closed now, and, in one rare case, with 5515 when
Cloud creates a new upstream checkout with the accepted window, which has expired. Recover in the
same way, except for a store that is closed now: `deliverySelections` cannot clear that 5516, so
update the cart to move the store's items to one fulfillment, then `prepare` again.

```typescript
try {
  await client.checkout.complete({ token, payment });
} catch (error: any) {
  if (
    error.statusCode === ENUM_CHECKOUT_STATUS_CODE_ERROR.REQUEST_DELIVERY_SELECTION_ERROR ||
    error.statusCode === ENUM_CHECKOUT_STATUS_CODE_ERROR.REQUEST_ONE_FULFILLMENT_PER_RETAILER_ERROR
  ) {
    // 5515: ENUM_CHECKOUT_DELIVERY_ERROR_CODE; 5516: ENUM_CHECKOUT_FULFILLMENT_ERROR_CODE.
    const codes = (error.errors ?? []).map((item: { code: string }) => item.code);
    // error.status is 400; error.message is Cloud's shared message.
    // Show the window picker again, or choose ASAP for a 5516 store with a window stored, then
    // prepare with new deliverySelections and complete. If the 5516 store is closed now, update
    // the cart to move its items to one fulfillment, then prepare again.
  }
}
```

Orders show the window in `fulfillments[].scheduledFor` and `fulfillments[].scheduledUntil`.

`scheduledDelivery` (checkout) is deprecated. The cart item `scheduledFor` is not used for delivery windows.

#### Presale Checkout

`checkout.prepare` lists the [presale cart events](#presale-items) in `events` and still succeeds,
except for a presale that has not started: prepare fails with HTTP 400 (5508), so
`PresaleNotStarted` never shows up in its `events`. `checkout.complete` fails with HTTP 400 and one
of these body `statusCode`s; show the cart again and prepare before retrying:

- 5508 `REQUEST_PRESALE_NOT_STARTED_ERROR`: the presale has not started yet.
- 5519 `REQUEST_PRESALE_EXPIRED_ERROR`: the reservation lapsed or the purchase window closed, and the presale line was removed.
- 5520 `REQUEST_PRESALE_LIMIT_EXCEEDED_ERROR`: the requested presale quantity is no longer available.
- 5521 `REQUEST_PRESALE_MIXED_CART_ERROR`: the regular lines were removed beside the presale.
- 5522 `REQUEST_PRESALE_NOT_FOUND_ERROR`: the presale is no longer offered and its line was removed.

#### Checkout Payment

For direct checkout payments, the flow is similar but uses the checkout session:

```typescript
// 1. First prepare the checkout
const preparedCheckout = await client.checkout.prepare({
  cartId: 'cart_id',
  // ... other checkout details
});

// 2. Initialize payment element with checkout session
const paymentElement = LiquidCommercePaymentElement({
  session: {
    key: preparedCheckout.data.payment.publicKey, // From checkout prepare response
    secret: preparedCheckout.data.payment.clientSecret, // From checkout prepare response
  }
});

// 3. Mount the element
await paymentElement.mount({
  elementId: 'payment-element-container',
  appearance: { theme: 'night' },
  elementOptions: { layout: 'tabs' },
});

// 4. Handle payment element events and create confirmation token
const result = await paymentElement.createConfirmationToken();

if (result.token) {
  // 5. Confirm the payment collected with the confirmation token
  const confirmation = await client.user.confirmPaymentSession(confirmationToken);

  if (confirmation?.data?.id) {
    // 6. Complete checkout with the confirmation token
    const completedCheckout = await client.checkout.complete({
      token: preparedCheckout.data.token,
      payment: confirmation?.data?.id,
    });
  }
}

// 7. Clean up
paymentElement.unmount();
paymentElement.destroy();
```

#### 3D Secure (Payment Authentication)

A bank can ask the shopper to confirm a payment (3D Secure) when the order is placed. Tell `checkout.complete` that your page can show that step, run it with the Payment Element, then call `checkout.complete` again:

```typescript
const order = {
  token: preparedCheckout.data.token,
  payment: paymentMethodId,
  canAuthenticatePayment: true,
};

try {
  const completedCheckout = await client.checkout.complete(order);
} catch (error) {
  // Null unless the payment waits on the shopper (status code 8104 with a client secret)
  const step = client.checkout.paymentAuthentication(error);
  if (!step) throw error;

  // Opens the bank's challenge. The element does not have to be mounted.
  const result = await paymentElement.authenticatePayment(step.clientSecret);

  if ('authenticated' in result) {
    // Same token and payment: the order is placed on the payment the shopper confirmed
    const completedCheckout = await client.checkout.complete(order);
  } else {
    // The shopper failed or closed the challenge. No order was placed.
    console.error(result.message);
  }
}
```

- Send `canAuthenticatePayment: true` only from a page that runs `authenticatePayment`. Without it a payment that needs 3D Secure fails as before, and nothing is held on the card.
- A payment that waits on the shopper stays open, and holds their card once they confirm it. It is released when `checkout.complete` is called again and does not resume it, or about an hour later.
- Call `checkout.complete` again with the same `token` and `payment`. If the cart or the card changed, the old payment is released and a new one starts, which can ask for the step again.
- Run the step once for each time the shopper places the order. If `checkout.complete` asks for it again right after a passed step, show a payment error instead of opening the step again.
- An order paid with a saved card has no mounted form. Create a payment session and a Payment Element from it, only to run the step:

  ```typescript
  const paymentSession = await client.user.paymentSession({ checkoutToken: order.token });

  const paymentElement = LiquidCommercePaymentElement({
    session: paymentSession.data,
    elementId: 'payment-element', // the type asks for it; nothing is mounted
  });

  const result = await paymentElement.authenticatePayment(step.clientSecret);
  ```

- Saving a card can ask for the same step. `createConfirmationToken` shows it by itself before it returns the token.
- To test in staging, use card `4000 0038 0000 0446`: it asks for the step when it is saved and again when it pays.

### Orders

Provides secure access to order data throughout the finalized states of the order lifecycle within the LiquidCommerce ecosystem.

```typescript
const orderClient = await LiquidCommerceOrders({
  userID: 'YOUR_ORDER_API_USER_ID',
  password: 'YOUR_ORDER_API_PASSWORD',
  env: LIQUID_COMMERCE_ENV.STAGE, // or PROD
});

// Fetch order details by ID or number
const orderResponse = await orderClient.order.fetch(/* reference id or order number */);
```

[Click here to access the docs for the order response structure](https://docs.liquidcommerce.cloud/types/order)

### Webhook

Webhook test services:

```typescript
// Test webhook endpoint
const webhookTestResult = await client.webhook.test(/* endpoint */);

// Response is a simple boolean indicating success or failure
// true = webhook test was successful
// false = webhook test failed
```

## Error Handling

The SDK throws errors for various scenarios. Always wrap SDK calls in try-catch blocks:

```typescript
try {
  const result = await client.someMethod();
} catch (error) {
  console.error('Operation failed:', error.message);
  // Handle specific error cases
}
```

Common error scenarios:

- Authentication failures
- Invalid parameters
- Network errors
- Resource not found
- Rate limiting
- Validation errors

## Price Handling

All monetary values in the SDK are handled in cents (the smallest currency unit). For example:

- $10.00 is represented as 1000
- $5.99 is represented as 599
- $0.50 is represented as 50

## Documentation

For more detailed information about each method and its parameters, please refer to our [official documentation](https://docs.liquidcommerce.cloud).
