import { afterEach, describe, expect, it, vi } from 'vitest';
import type { AuthenticatedService } from '../src/core';
import { CartHelperService } from '../src/core/cart-helper.service';
import { LocationHelperService } from '../src/core/location-helper.service';
import type { ICartUpdateParams } from '../src/interfaces';
import { CartService } from '../src/services/cart.service';

const setup = () => {
  const post = vi.fn().mockResolvedValue({ cart: { id: 'cart-1' } });
  const service = new CartService(
    { post } as unknown as AuthenticatedService,
    new CartHelperService(new LocationHelperService())
  );
  return { post, service };
};

const item = { partNumber: '123456789012_retailer', quantity: 2, fulfillmentId: 'fulfillment-1' };

describe('CartService.update', () => {
  afterEach(() => vi.restoreAllMocks());

  it('sends no items when they are left out, so Cloud keeps the ones in the cart', async () => {
    const { post, service } = setup();

    await service.update({
      id: ' cart-1 ',
      canShowCartOffers: true,
      dismissedCartOfferIds: ['01JZZZZZZZZZZZZZZZZZZZZZZA'],
    });

    expect(post).toHaveBeenCalledWith('/cart/update', {
      id: 'cart-1',
      canShowCartOffers: true,
      dismissedCartOfferIds: ['01JZZZZZZZZZZZZZZZZZZZZZZA'],
      refresh: false,
    });
    expect(post.mock.calls[0][1]).not.toHaveProperty('items');
  });

  it('still sends and normalizes the items it is given', async () => {
    const { post, service } = setup();

    await service.update({
      id: 'cart-1',
      items: [{ ...item, quantity: 2.7, engravingLines: [' CHEERS ', ' '] }],
      promoCode: 'SAVE10',
    });

    expect(post).toHaveBeenCalledWith('/cart/update', {
      id: 'cart-1',
      items: [{ ...item, quantity: 2, engravingLines: ['CHEERS'] }],
      promoCode: 'SAVE10',
      refresh: false,
    });
  });

  it.each([
    ['an empty list', { id: 'cart-1', items: [] }],
    ['a list that is no array', { id: 'cart-1', items: null }],
    ['no items and no cart', { id: '' }],
  ])('refuses %s', async (_, params) => {
    vi.spyOn(console, 'error').mockImplementation(() => undefined);
    const { post, service } = setup();

    await expect(service.update(params as unknown as ICartUpdateParams)).rejects.toThrow(
      'Items must be a non-empty array'
    );
    expect(post).not.toHaveBeenCalled();
  });
});
