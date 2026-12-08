import type { ICoreParams } from '../types';

/**
 * Interface representing an address.
 *
 * This interface can be used to represent any physical address, such as
 * a home or business location.
 *
 * Properties:
 * - id: An optional unique identifier for the address.
 * - one: The first line of the address, often containing street details.
 * - two: The second line of the address, often containing apartment or suite details.
 * - city: The city in which the address is located.
 * - state: The state or region in which the address is located.
 * - zip: The postal or ZIP code associated with the address.
 * - country: An optional field for the country in which the address is located.
 */
export interface IAddress {
  id?: string;

  one: string;

  two: string;

  city: string;

  state: string;

  zip: string;

  country?: string;
}

/**
 * Interface representing geographic coordinates.
 *
 * Properties:
 * - `lat`: Latitude of the geographic location. Range is -90 to 90.
 * - `long`: Longitude of the geographic location. Range is -180 to 180.
 */
export interface ICoords {
  lat: number;
  long: number;
}

/**
 * ILoc interface represents a location that can optionally include an address and coordinates.
 *
 * @typedef {Object} ILoc
 * @property {IAddress} [address] - Optional property representing the physical address of the location.
 * @property {ICoords} [coords] - Optional property representing the geographical coordinates of the location.
 */
export interface ILoc {
  address?: IAddress;
  coords?: ICoords;
}

/**
 * Represents a base interface for location-based data that extends core parameters.
 *
 * @interface
 * @extends {ICoreParams}
 *
 * @property {ILoc} [loc] - Optional location data.
 */
export interface ILocBase extends ICoreParams {
  loc?: ILoc;
}

/**
 * IAddressAutocompleteParams represents the parameters required for the address autocomplete feature.
 * This interface extends the ICoreParams interface.
 *
 * @interface
 * @extends ICoreParams
 *
 * @property {string} input - The user's input string for address lookup.
 * @property {string} [sessionToken] - The Google Places session token for the autocomplete session.
 */
export interface IAddressAutocompleteParams extends ICoreParams {
  input: string;

  sessionToken?: string;
}

/**
 * Interface representing the result of an address autocomplete operation.
 *
 * @interface
 * @property {string} id - The unique identifier for the address result.
 * @property {string} description - The descriptive text of the address result.
 */
export interface IAddressAutocompleteResult {
  id: string;

  description: string;
}

/**
 * Interface representing the parameters for address details.
 * This interface extends the ICoreParams interface to include core parameter properties.
 *
 * Extends:
 *  - ICoreParams
 *
 * Properties:
 *  - id: Represents the unique identifier for the address details.
 *  - sessionToken: The optional Google Places session token used for autocomplete.
 */
export interface IAddressDetailsParams extends ICoreParams {
  id: string;

  sessionToken?: string;
}

/**
 * Interface representing the result of address details.
 *
 * @interface IAddressDetailsResult
 *
 * @property {string} formattedAddress - The formatted address as a string.
 * @property {ICoords} coords - The coordinates associated with the address.
 * @property {Omit<IAddress, 'id'>} address - The address object containing all address fields except the id property.
 */
export interface IAddressDetailsResult {
  formattedAddress: string;

  coords: ICoords;

  address: Omit<IAddress, 'id'>;
}

/**
 * Parameters for forward geocoding: free text to Google geocoding results.
 *
 * @property {string} address - The address text to geocode, e.g. `100 6th Avenue, New York, NY 10013`.
 * @property {string} [components] - Google's component filter, e.g. `country:US|postal_code:10013`.
 */
export interface IAddressGeocodeParams extends ICoreParams {
  address: string;

  components?: string;
}

/**
 * Parameters for reverse geocoding: coordinates to Google geocoding results,
 * e.g. to fill a delivery address from the browser's location.
 *
 * @property {number} lat - Latitude, -90 to 90.
 * @property {number} long - Longitude, -180 to 180.
 */
export interface IAddressReverseGeocodeParams extends ICoreParams, ICoords {}

/**
 * One component of a geocoded address (street number, route, locality, country, ...).
 */
export interface IAddressGeocodeComponent {
  longName: string;

  shortName: string;

  types: string[];
}

/**
 * One Google geocoding result.
 *
 * @property {string} placeId - Google place ID; pass it to `address.details` (or as a user
 *   address `placesId`) to get the same normalized address autocomplete produces.
 * @property {string} formattedAddress - Google's one-line address.
 * @property {string[]} types - Google result types, e.g. `street_address`, `premise`, `route`.
 * @property {boolean} partialMatch - True when Google could not match the whole input.
 */
export interface IAddressGeocodeResultItem {
  placeId: string;

  formattedAddress: string;

  types: string[];

  partialMatch: boolean;

  addressComponents: IAddressGeocodeComponent[];

  location?: ICoords | null;
}

/**
 * Geocoding results, unfiltered. `status` is Google's own (`OK`, `ZERO_RESULTS`,
 * `REQUEST_DENIED`, ...): the caller decides what a non-OK status means.
 */
export interface IAddressGeocodeResult {
  status: string;

  results: IAddressGeocodeResultItem[];
}
