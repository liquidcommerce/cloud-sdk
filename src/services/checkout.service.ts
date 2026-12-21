import type { AuthenticatedService, CheckoutHelperService } from '../core';
import { ENUM_PAYMENT_STATUS_CODE_ERROR } from '../enums';
import type {
  ICheckoutCompleteParams,
  ICheckoutCompleteResponse,
  ICheckoutPaymentAuthentication,
  ICheckoutPrepareParams,
  ICheckoutPrepareResponse,
} from '../interfaces';
import type { IApiResponseWithoutData } from '../types';

/**
 * The error as it is logged. The answer that hands a payment to the shopper (3D Secure) carries
 * the payment's client secret, which must not reach the console.
 */
function withoutClientSecret(error: unknown): unknown {
  const data = (error as { data?: unknown } | null)?.data;
  if (data === null || typeof data !== 'object' || !('clientSecret' in data)) {
    return error;
  }

  return { ...(error as object), data: { ...data, clientSecret: '[redacted]' } };
}

/**
 * A service for managing the checkout process.
 */
export class CheckoutService {
  private readonly servicePath = '/checkout';

  constructor(
    private client: AuthenticatedService,
    private checkoutHelperService: CheckoutHelperService
  ) {}

  /**
   * Prepares a checkout based on the provided parameters.
   *
   * @param {ICheckoutPrepareParams} params - The parameters for preparing the checkout.
   * @returns {Promise<IApiResponseWithoutData<ICheckoutPrepareResponse>>} A promise that resolves to the prepared checkout data.
   * @throws {Error} If the checkout preparation request fails.
   */
  public async prepare(
    params: ICheckoutPrepareParams
  ): Promise<IApiResponseWithoutData<ICheckoutPrepareResponse>> {
    try {
      const validatedParams = this.checkoutHelperService.validateAndNormalizePrepareParams(params);
      return await this.client.post<IApiResponseWithoutData<ICheckoutPrepareResponse>>(
        `${this.servicePath}/prepare`,
        validatedParams
      );
    } catch (error) {
      console.error('Checkout prepare request failed:', error);
      throw error;
    }
  }

  /**
   * Completes the checkout process.
   *
   * @param params - The parameters required to complete the checkout.
   * @returns A promise that resolves to the API response without data for the completed checkout.
   * @throws Throws an error if the checkout complete request fails.
   */
  public async complete(
    params: ICheckoutCompleteParams
  ): Promise<IApiResponseWithoutData<ICheckoutCompleteResponse>> {
    try {
      const validatedParams = this.checkoutHelperService.validateAndNormalizeCompleteParams(params);
      return await this.client.post<IApiResponseWithoutData<ICheckoutCompleteResponse>>(
        `${this.servicePath}/complete`,
        validatedParams
      );
    } catch (error) {
      console.error('Checkout complete request failed:', withoutClientSecret(error));
      throw error;
    }
  }

  /**
   * Reads the authentication step out of the error `complete` rejected with.
   *
   * @param error - What `complete` threw.
   * @returns The client secret and intent id, or null for any other error, including an 8104
   * that carries no secret (the payment was not kept, so there is nothing to authenticate).
   */
  public paymentAuthentication(error: unknown): ICheckoutPaymentAuthentication | null {
    if (error === null || typeof error !== 'object') {
      return null;
    }

    const { statusCode, data } = error as { statusCode?: unknown; data?: Record<string, unknown> };
    if (
      statusCode !== ENUM_PAYMENT_STATUS_CODE_ERROR.PAYMENT_AUTHENTICATION_REQUIRED ||
      typeof data?.clientSecret !== 'string' ||
      !data.clientSecret ||
      typeof data.intentId !== 'string'
    ) {
      return null;
    }

    return { clientSecret: data.clientSecret, intentId: data.intentId };
  }
}
