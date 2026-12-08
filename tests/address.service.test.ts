import { afterEach, describe, expect, it, vi } from 'vitest';
import { AuthenticatedService } from '../src/core/authenticated.service';
import { LIQUID_COMMERCE_ENV } from '../src/enums';
import { AddressService } from '../src/services/address.service';

const createClient = () =>
  new AuthenticatedService({
    apiKey: 'liquid-api-key',
    baseURL: 'https://cloud.example/',
    env: LIQUID_COMMERCE_ENV.PROD,
  });

const successfulResponse = (body: unknown) =>
  new Response(JSON.stringify(body), {
    status: 200,
    headers: { 'Content-Type': 'application/json' },
  });

describe('AddressService', () => {
  afterEach(() => {
    vi.unstubAllGlobals();
  });

  it('forwards the Places session token in autocomplete requests', async () => {
    const fetch = vi
      .fn<typeof globalThis.fetch>()
      .mockResolvedValueOnce(
        successfulResponse({
          data: {
            token: 'access-token',
            exp: Date.now() + 60_000,
          },
        })
      )
      .mockResolvedValueOnce(successfulResponse({ data: [] }));
    vi.stubGlobal('fetch', fetch);
    const service = new AddressService(createClient());

    await service.autocomplete(
      {
        input: '123 Main',
        sessionToken: 'places-session-token',
      },
      'google-places-api-key'
    );

    expect(fetch).toHaveBeenNthCalledWith(
      2,
      'https://cloud.example/api/address/autocomplete',
      expect.objectContaining({
        method: 'POST',
        body: JSON.stringify({
          input: '123 Main',
          sessionToken: 'places-session-token',
          key: 'google-places-api-key',
        }),
      })
    );
  });

  it('forwards the Places session token in details requests', async () => {
    const fetch = vi
      .fn<typeof globalThis.fetch>()
      .mockResolvedValueOnce(
        successfulResponse({
          data: {
            token: 'access-token',
            exp: Date.now() + 60_000,
          },
        })
      )
      .mockResolvedValueOnce(successfulResponse({ data: {} }));
    vi.stubGlobal('fetch', fetch);
    const service = new AddressService(createClient());

    await service.details(
      {
        id: 'google-place-id',
        sessionToken: 'places-session-token',
      },
      'google-places-api-key'
    );

    expect(fetch).toHaveBeenNthCalledWith(
      2,
      'https://cloud.example/api/address/details',
      expect.objectContaining({
        method: 'POST',
        body: JSON.stringify({
          id: 'google-place-id',
          sessionToken: 'places-session-token',
          key: 'google-places-api-key',
        }),
      })
    );
  });

  const authedFetch = (body: unknown) =>
    vi
      .fn<typeof globalThis.fetch>()
      .mockResolvedValueOnce(
        successfulResponse({
          data: {
            token: 'access-token',
            exp: Date.now() + 60_000,
          },
        })
      )
      .mockResolvedValueOnce(successfulResponse(body));

  it('posts coordinates and the Google key to reverse geocode', async () => {
    const result = {
      status: 'OK',
      results: [
        {
          placeId: 'google-place-id',
          formattedAddress: '100 6th Ave, New York, NY 10013, USA',
          types: ['street_address'],
          partialMatch: false,
          addressComponents: [{ longName: 'United States', shortName: 'US', types: ['country'] }],
          location: { lat: 40.7213, long: -74.0047 },
        },
      ],
    };
    const fetch = authedFetch({ statusCode: 200, data: result });
    vi.stubGlobal('fetch', fetch);
    const service = new AddressService(createClient());

    const response = await service.reverseGeocode(
      { lat: 40.7384, long: -73.9937 },
      'google-places-api-key'
    );

    expect(fetch).toHaveBeenNthCalledWith(
      2,
      'https://cloud.example/api/address/reverse-geocode',
      expect.objectContaining({
        method: 'POST',
        body: JSON.stringify({
          lat: 40.7384,
          long: -73.9937,
          key: 'google-places-api-key',
        }),
      })
    );
    expect(response.data).toEqual(result);
  });

  it('posts the address text and component filter to geocode', async () => {
    const fetch = authedFetch({ statusCode: 200, data: { status: 'ZERO_RESULTS', results: [] } });
    vi.stubGlobal('fetch', fetch);
    const service = new AddressService(createClient());

    await service.geocode(
      { address: '100 6th Avenue, New York', components: 'country:US' },
      'google-places-api-key'
    );

    expect(fetch).toHaveBeenNthCalledWith(
      2,
      'https://cloud.example/api/address/geocode',
      expect.objectContaining({
        method: 'POST',
        body: JSON.stringify({
          address: '100 6th Avenue, New York',
          components: 'country:US',
          key: 'google-places-api-key',
        }),
      })
    );
  });
});
