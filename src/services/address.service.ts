import type { AuthenticatedService } from '../core';
import type {
  IAddressAutocompleteParams,
  IAddressAutocompleteResult,
  IAddressDetailsParams,
  IAddressDetailsResult,
  IAddressGeocodeParams,
  IAddressGeocodeResult,
  IAddressReverseGeocodeParams,
} from '../interfaces';
import type { AddressServiceResponse } from '../types';

/**
 * Represents a service for interacting with address-related functionality.
 */
export class AddressService {
  private client: AuthenticatedService;

  constructor(client: AuthenticatedService) {
    this.client = client;
  }

  /**
   * Performs autocomplete on an address using the Google Places API.
   * @param {IAddressAutocompleteParams} params - The parameters for the autocomplete request.
   * @param {string} googlePlacesApiKey - The API key for accessing the Google Places API.
   * @return {Promise<AddressServiceResponse<IAddressAutocompleteResult[]>>} - A Promise that resolves to the autocomplete response.
   * @throws {Error} - If the autocomplete request fails.
   */
  public async autocomplete(
    params: IAddressAutocompleteParams,
    googlePlacesApiKey: string
  ): Promise<AddressServiceResponse<IAddressAutocompleteResult[]>> {
    try {
      return await this.client.post<AddressServiceResponse<IAddressAutocompleteResult[]>>(
        '/address/autocomplete',
        {
          ...params,
          key: googlePlacesApiKey,
        }
      );
    } catch (error) {
      console.error('Address autocomplete request failed:', error);
      throw error;
    }
  }

  /**
   * Retrieves detailed information about an address using Google Places API.
   *
   * @async
   * @param {IAddressDetailsParams} params - The parameters for retrieving address details.
   * @param {string} googlePlacesApiKey - The API key for accessing Google Places API.
   * @return {Promise<AddressServiceResponse<IAddressDetailsResult>>} A promise that resolves to the response containing the detailed information about an address.
   * @throws {Error} if the request to retrieve address details fails.
   */
  public async details(
    params: IAddressDetailsParams,
    googlePlacesApiKey: string
  ): Promise<AddressServiceResponse<IAddressDetailsResult>> {
    try {
      return await this.client.post<AddressServiceResponse<IAddressDetailsResult>>(
        '/address/details',
        {
          ...params,
          key: googlePlacesApiKey,
        }
      );
    } catch (error) {
      console.error('Address details request failed:', error);
      throw error;
    }
  }

  /**
   * Geocodes free-text address input through Google, with the partner's key.
   *
   * @param {IAddressGeocodeParams} params - The address text and optional component filter.
   * @param {string} googlePlacesApiKey - The Google key; Cloud uses the partner's own when empty.
   * @return {Promise<AddressServiceResponse<IAddressGeocodeResult>>} Google's status and results.
   * @throws {Error} if the request fails.
   */
  public async geocode(
    params: IAddressGeocodeParams,
    googlePlacesApiKey: string
  ): Promise<AddressServiceResponse<IAddressGeocodeResult>> {
    try {
      return await this.client.post<AddressServiceResponse<IAddressGeocodeResult>>(
        '/address/geocode',
        {
          ...params,
          key: googlePlacesApiKey,
        }
      );
    } catch (error) {
      console.error('Address geocode request failed:', error);
      throw error;
    }
  }

  /**
   * Reverse geocodes coordinates through Google, with the partner's key.
   *
   * @param {IAddressReverseGeocodeParams} params - The latitude and longitude.
   * @param {string} googlePlacesApiKey - The Google key; Cloud uses the partner's own when empty.
   * @return {Promise<AddressServiceResponse<IAddressGeocodeResult>>} Google's status and results.
   * @throws {Error} if the request fails.
   */
  public async reverseGeocode(
    params: IAddressReverseGeocodeParams,
    googlePlacesApiKey: string
  ): Promise<AddressServiceResponse<IAddressGeocodeResult>> {
    try {
      return await this.client.post<AddressServiceResponse<IAddressGeocodeResult>>(
        '/address/reverse-geocode',
        {
          ...params,
          key: googlePlacesApiKey,
        }
      );
    } catch (error) {
      console.error('Address reverse geocode request failed:', error);
      throw error;
    }
  }
}
