import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

const handleNextAction = vi.fn();
const loadStripe = vi.fn(async (_key: string) => ({ handleNextAction }));

vi.mock('@stripe/stripe-js', () => ({ loadStripe: (key: string) => loadStripe(key) }));

const { LiquidCommercePaymentElement } = await import('../src/liquid-commerce-payment-element');

let sessions = 0;
const element = () => {
  sessions += 1;
  return LiquidCommercePaymentElement({
    session: { key: 'pk_test_1', secret: `seti_${sessions}_secret_x`, createdAt: new Date(0) },
    elementId: 'payment',
  });
};

describe('payment element: authenticatePayment (3D Secure)', () => {
  beforeEach(() => {
    vi.stubGlobal('window', {});
    vi.spyOn(console, 'error').mockImplementation(() => undefined);
  });

  afterEach(() => {
    vi.unstubAllGlobals();
    vi.restoreAllMocks();
    handleNextAction.mockReset();
    loadStripe.mockClear();
  });

  it.each(['requires_capture', 'succeeded'])(
    'reports the payment authenticated when it ends %s, without mounting the form',
    async (status) => {
      handleNextAction.mockResolvedValue({ paymentIntent: { status } });

      await expect(element().authenticatePayment('pi_1_secret_2')).resolves.toEqual({
        authenticated: true,
      });
      expect(loadStripe).toHaveBeenCalledWith('pk_test_1');
      expect(handleNextAction).toHaveBeenCalledWith({ clientSecret: 'pi_1_secret_2' });
    }
  );

  it('reports the provider error of a failed step', async () => {
    handleNextAction.mockResolvedValue({
      error: { message: 'We are unable to authenticate your payment method.', code: 'payment_intent_authentication_failure' },
    });

    await expect(element().authenticatePayment('pi_1_secret_2')).resolves.toEqual({
      type: 'confirm_error',
      message: 'We are unable to authenticate your payment method.',
      code: 'payment_intent_authentication_failure',
    });
  });

  it.each([
    'requires_action',
    'requires_payment_method',
    'canceled',
    'processing',
    'requires_confirmation',
    'a_status_added_later',
    undefined,
  ])(
    'does not report a payment left %s as authenticated',
    async (status) => {
      handleNextAction.mockResolvedValue({ paymentIntent: status ? { status } : undefined });

      await expect(element().authenticatePayment('pi_1_secret_2')).resolves.toMatchObject({
        type: 'confirm_error',
        message: 'Payment authentication failed',
      });
    }
  );

  it("reports the payment's own error when the failed step comes back without one", async () => {
    handleNextAction.mockResolvedValue({
      paymentIntent: {
        status: 'requires_payment_method',
        last_payment_error: {
          message: 'We are unable to authenticate your payment method.',
          code: 'payment_intent_authentication_failure',
        },
      },
    });

    await expect(element().authenticatePayment('pi_1_secret_2')).resolves.toEqual({
      type: 'confirm_error',
      message: 'We are unable to authenticate your payment method.',
      code: 'payment_intent_authentication_failure',
    });
  });

  it('asks for a client secret before it loads the provider', async () => {
    await expect(element().authenticatePayment('')).resolves.toEqual({
      type: 'validation_error',
      message: 'A client secret is required.',
    });
    expect(loadStripe).not.toHaveBeenCalled();
  });

  it('answers an error, not a rejection, when the provider throws', async () => {
    handleNextAction.mockRejectedValue(new Error('boom'));

    await expect(element().authenticatePayment('pi_1_secret_2')).resolves.toEqual({
      type: 'client_error',
      message: 'Unexpected error: boom',
    });
  });

  it('needs a browser', async () => {
    vi.unstubAllGlobals();

    await expect(element().authenticatePayment('pi_1_secret_2')).resolves.toMatchObject({
      type: 'client_error',
    });
    expect(loadStripe).not.toHaveBeenCalled();
  });
});
