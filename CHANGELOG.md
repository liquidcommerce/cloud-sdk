# [1.23.0](https://github.com/liquidcommerce/cloud-sdk/compare/v1.22.0...v1.23.0) (2026-12-29)


### Features

* **cart:** update a cart without sending its items ([#182](https://github.com/liquidcommerce/cloud-sdk/issues/182)) ([10af495](https://github.com/liquidcommerce/cloud-sdk/commit/10af4952c968c4302269834b4c160aaacc69565b))

# [1.10.0-beta.24](https://github.com/liquidcommerce/cloud-sdk/compare/v1.10.0-beta.23...v1.10.0-beta.24) (2026-12-29)


### Features

* **cart:** update a cart without sending its items ([#182](https://github.com/liquidcommerce/cloud-sdk/issues/182)) ([10af495](https://github.com/liquidcommerce/cloud-sdk/commit/10af4952c968c4302269834b4c160aaacc69565b))

# [1.22.0](https://github.com/liquidcommerce/cloud-sdk/compare/v1.21.1...v1.22.0) (2026-12-21)


### Bug Fixes

* **checkout:** keep the payment's client secret out of the console (DELIV-2782) ([b815cc1](https://github.com/liquidcommerce/cloud-sdk/commit/b815cc14e48cf4f5ccee06c5438cfb21a0d59ce3))
* **ci:** build the UMD before upload when no release ran ([8c63479](https://github.com/liquidcommerce/cloud-sdk/commit/8c634798402b5504c48eff907bf6251539bd7e71))
* **ci:** upload the UMD with workload identity instead of a service account key ([#180](https://github.com/liquidcommerce/cloud-sdk/issues/180)) ([307b4ac](https://github.com/liquidcommerce/cloud-sdk/commit/307b4ac10fb9fa51db787d5c5b6bb1efe10a6680))
* **payment:** count only an authorized payment as authenticated after the 3DS step (DELIV-2782) ([4521f2a](https://github.com/liquidcommerce/cloud-sdk/commit/4521f2a67ac27d665404ebe5e705d569b4d80610))


### Features

* **checkout:** run the 3DS step a payment asks for when the order is placed (DELIV-2782) ([769e392](https://github.com/liquidcommerce/cloud-sdk/commit/769e392456b55e56f31dc04030839f93765e9ea0))

# [1.10.0-beta.23](https://github.com/liquidcommerce/cloud-sdk/compare/v1.10.0-beta.22...v1.10.0-beta.23) (2026-12-21)


### Bug Fixes

* **ci:** build the UMD before upload when no release ran ([8c63479](https://github.com/liquidcommerce/cloud-sdk/commit/8c634798402b5504c48eff907bf6251539bd7e71))

# [1.10.0-beta.22](https://github.com/liquidcommerce/cloud-sdk/compare/v1.10.0-beta.21...v1.10.0-beta.22) (2026-12-21)


### Bug Fixes

* **ci:** upload the UMD with workload identity instead of a service account key ([#180](https://github.com/liquidcommerce/cloud-sdk/issues/180)) ([307b4ac](https://github.com/liquidcommerce/cloud-sdk/commit/307b4ac10fb9fa51db787d5c5b6bb1efe10a6680))

# [1.10.0-beta.21](https://github.com/liquidcommerce/cloud-sdk/compare/v1.10.0-beta.20...v1.10.0-beta.21) (2026-12-21)


### Bug Fixes

* **checkout:** keep the payment's client secret out of the console (DELIV-2782) ([b815cc1](https://github.com/liquidcommerce/cloud-sdk/commit/b815cc14e48cf4f5ccee06c5438cfb21a0d59ce3))

# [1.10.0-beta.20](https://github.com/liquidcommerce/cloud-sdk/compare/v1.10.0-beta.19...v1.10.0-beta.20) (2026-12-10)


### Bug Fixes

* **payment:** count only an authorized payment as authenticated after the 3DS step (DELIV-2782) ([4521f2a](https://github.com/liquidcommerce/cloud-sdk/commit/4521f2a67ac27d665404ebe5e705d569b4d80610))


### Features

* **checkout:** run the 3DS step a payment asks for when the order is placed (DELIV-2782) ([769e392](https://github.com/liquidcommerce/cloud-sdk/commit/769e392456b55e56f31dc04030839f93765e9ea0))

## [1.21.1](https://github.com/liquidcommerce/cloud-sdk/compare/v1.21.0...v1.21.1) (2026-12-08)


### Bug Fixes

* **address:** geocode and reverse geocode through Cloud (DELIV-3144) ([5dc2138](https://github.com/liquidcommerce/cloud-sdk/commit/5dc213823a8163f2b0310b61e6061e739e2fb1b6))

# [1.10.0-beta.19](https://github.com/liquidcommerce/cloud-sdk/compare/v1.10.0-beta.18...v1.10.0-beta.19) (2026-12-08)


### Bug Fixes

* **address:** geocode and reverse geocode through Cloud (DELIV-3144) ([5dc2138](https://github.com/liquidcommerce/cloud-sdk/commit/5dc213823a8163f2b0310b61e6061e739e2fb1b6))

# [1.21.0](https://github.com/liquidcommerce/cloud-sdk/compare/v1.20.0...v1.21.0) (2026-11-16)


### Bug Fixes

* **types:** document the delivery window on checkout fulfillments (DELIV-2840) ([e858c16](https://github.com/liquidcommerce/cloud-sdk/commit/e858c16eb95130e9702ed780f70bbfb56e385a59))
* **types:** leave ASAP out of the 5516 message and document two refusals (DELIV-2843) ([cf94b37](https://github.com/liquidcommerce/cloud-sdk/commit/cf94b37ee59d795db419706fb4b4bde01ef6690e))
* **types:** make order fulfillment scheduledUntil optional (DELIV-2840) ([24edd2e](https://github.com/liquidcommerce/cloud-sdk/commit/24edd2ed6ca318535255c7e04e720e49f2c68b9b))
* **types:** match delivery availability and window docs to Cloud (DELIV-2840) ([dcd978d](https://github.com/liquidcommerce/cloud-sdk/commit/dcd978d2bbff4adf5235f45645cdfc27e44f320b))
* **types:** restore scheduledFor as string | Date on checkout fulfillments (DELIV-2840) ([241bf70](https://github.com/liquidcommerce/cloud-sdk/commit/241bf7078da1228467e82da8e507261aff50d7cd))
* **types:** type checkout fulfillment scheduledFor as a string like scheduledUntil (DELIV-2840) ([1ee6648](https://github.com/liquidcommerce/cloud-sdk/commit/1ee6648a3401a4c95ca9ccad6fe42a3b39688bda))


### Features

* **checkout:** add the delivery_window_required code for a store that is closed now (DELIV-2842) ([a4d4249](https://github.com/liquidcommerce/cloud-sdk/commit/a4d4249b251c52c5a99328a2d5fdfd7e14739e88))
* **checkout:** add the multiple_fulfillment_options_per_store error and status 5516 (DELIV-2843) ([078797b](https://github.com/liquidcommerce/cloud-sdk/commit/078797b25b80b683c170b62d00b65b30e39bb0f1))
* **checkout:** match Cloud's deliverySelections limits before prepare (DELIV-2840) ([f18ef08](https://github.com/liquidcommerce/cloud-sdk/commit/f18ef08a3acaf4799c22a068c33497825ce0326c))
* **checkout:** validate delivery selections in prepare (DELIV-2840) ([e0ed746](https://github.com/liquidcommerce/cloud-sdk/commit/e0ed74625e94c4ed4942cfe22964951a843a7b58))
* **enums:** add DELIVERY_SELECTION_NOT_ACCEPTED from Elements services (DELIV-2840) ([959290c](https://github.com/liquidcommerce/cloud-sdk/commit/959290cc3afd4753870eb589da9dbd4eb101dd44))
* **enums:** sync checkout codes 5514 and 5515 with Cloud (DELIV-2840) ([6087680](https://github.com/liquidcommerce/cloud-sdk/commit/6087680371b55f4d9236ad992dc8116671997986))
* **types:** add delivery scheduling types (DELIV-2840) ([1944269](https://github.com/liquidcommerce/cloud-sdk/commit/19442692e1dd4392d75d2dd4e2ee274de1aef890))
* **types:** add deliveryScheduling.selectedSlot with the window's real end and cutoff (DELIV-2840) ([aaeb2b8](https://github.com/liquidcommerce/cloud-sdk/commit/aaeb2b84799fcafe975449e922c02ff7d0014277))
* **types:** presale checkoutFlow, mixed-cart presale events and refusal codes (DELIV-2046) ([92763c3](https://github.com/liquidcommerce/cloud-sdk/commit/92763c364624ffcfc7939c3b430f4ede3bffba15))

# [1.10.0-beta.18](https://github.com/liquidcommerce/cloud-sdk/compare/v1.10.0-beta.17...v1.10.0-beta.18) (2026-11-13)


### Features

* **types:** presale checkoutFlow, mixed-cart presale events and refusal codes (DELIV-2046) ([92763c3](https://github.com/liquidcommerce/cloud-sdk/commit/92763c364624ffcfc7939c3b430f4ede3bffba15))

# [1.10.0-beta.17](https://github.com/liquidcommerce/cloud-sdk/compare/v1.10.0-beta.16...v1.10.0-beta.17) (2026-10-15)


### Bug Fixes

* **types:** leave ASAP out of the 5516 message and document two refusals (DELIV-2843) ([cf94b37](https://github.com/liquidcommerce/cloud-sdk/commit/cf94b37ee59d795db419706fb4b4bde01ef6690e))


### Features

* **checkout:** add the delivery_window_required code for a store that is closed now (DELIV-2842) ([a4d4249](https://github.com/liquidcommerce/cloud-sdk/commit/a4d4249b251c52c5a99328a2d5fdfd7e14739e88))
* **checkout:** add the multiple_fulfillment_options_per_store error and status 5516 (DELIV-2843) ([078797b](https://github.com/liquidcommerce/cloud-sdk/commit/078797b25b80b683c170b62d00b65b30e39bb0f1))

# [1.10.0-beta.16](https://github.com/liquidcommerce/cloud-sdk/compare/v1.10.0-beta.15...v1.10.0-beta.16) (2026-10-13)


### Bug Fixes

* **types:** document the delivery window on checkout fulfillments (DELIV-2840) ([e858c16](https://github.com/liquidcommerce/cloud-sdk/commit/e858c16eb95130e9702ed780f70bbfb56e385a59))
* **types:** make order fulfillment scheduledUntil optional (DELIV-2840) ([24edd2e](https://github.com/liquidcommerce/cloud-sdk/commit/24edd2ed6ca318535255c7e04e720e49f2c68b9b))
* **types:** match delivery availability and window docs to Cloud (DELIV-2840) ([dcd978d](https://github.com/liquidcommerce/cloud-sdk/commit/dcd978d2bbff4adf5235f45645cdfc27e44f320b))
* **types:** restore scheduledFor as string | Date on checkout fulfillments (DELIV-2840) ([241bf70](https://github.com/liquidcommerce/cloud-sdk/commit/241bf7078da1228467e82da8e507261aff50d7cd))
* **types:** type checkout fulfillment scheduledFor as a string like scheduledUntil (DELIV-2840) ([1ee6648](https://github.com/liquidcommerce/cloud-sdk/commit/1ee6648a3401a4c95ca9ccad6fe42a3b39688bda))


### Features

* **checkout:** match Cloud's deliverySelections limits before prepare (DELIV-2840) ([f18ef08](https://github.com/liquidcommerce/cloud-sdk/commit/f18ef08a3acaf4799c22a068c33497825ce0326c))
* **checkout:** validate delivery selections in prepare (DELIV-2840) ([e0ed746](https://github.com/liquidcommerce/cloud-sdk/commit/e0ed74625e94c4ed4942cfe22964951a843a7b58))
* **enums:** add DELIVERY_SELECTION_NOT_ACCEPTED from Elements services (DELIV-2840) ([959290c](https://github.com/liquidcommerce/cloud-sdk/commit/959290cc3afd4753870eb589da9dbd4eb101dd44))
* **enums:** sync checkout codes 5514 and 5515 with Cloud (DELIV-2840) ([6087680](https://github.com/liquidcommerce/cloud-sdk/commit/6087680371b55f4d9236ad992dc8116671997986))
* **types:** add delivery scheduling types (DELIV-2840) ([1944269](https://github.com/liquidcommerce/cloud-sdk/commit/19442692e1dd4392d75d2dd4e2ee274de1aef890))
* **types:** add deliveryScheduling.selectedSlot with the window's real end and cutoff (DELIV-2840) ([aaeb2b8](https://github.com/liquidcommerce/cloud-sdk/commit/aaeb2b84799fcafe975449e922c02ff7d0014277))

# [1.20.0](https://github.com/liquidcommerce/cloud-sdk/compare/v1.19.0...v1.20.0) (2026-10-06)


### Bug Fixes

* **client:** read error text from error or errors when message is missing ([567ac21](https://github.com/liquidcommerce/cloud-sdk/commit/567ac21ea4acdbf3113a6aca2b50bf11078a1ab0))


### Features

* **enums:** add 8111 PAYMENT_INVALID_EXPIRY, returned on the Minibar lane ([23ef1a1](https://github.com/liquidcommerce/cloud-sdk/commit/23ef1a138693ac56dd0b05721a9cff76299cf367))
* **enums:** sync checkout codes with Cloud and add payment codes ([662e827](https://github.com/liquidcommerce/cloud-sdk/commit/662e8275ed6df984365bf52328c5b8a6b2cb92ab))

# [1.10.0-beta.15](https://github.com/liquidcommerce/cloud-sdk/compare/v1.10.0-beta.14...v1.10.0-beta.15) (2026-10-05)


### Bug Fixes

* **client:** read error text from error or errors when message is missing ([567ac21](https://github.com/liquidcommerce/cloud-sdk/commit/567ac21ea4acdbf3113a6aca2b50bf11078a1ab0))


### Features

* **enums:** add 8111 PAYMENT_INVALID_EXPIRY, returned on the Minibar lane ([23ef1a1](https://github.com/liquidcommerce/cloud-sdk/commit/23ef1a138693ac56dd0b05721a9cff76299cf367))
* **enums:** sync checkout codes with Cloud and add payment codes ([662e827](https://github.com/liquidcommerce/cloud-sdk/commit/662e8275ed6df984365bf52328c5b8a6b2cb92ab))

# [1.19.0](https://github.com/liquidcommerce/cloud-sdk/compare/v1.18.0...v1.19.0) (2026-09-30)


### Bug Fixes

* **types:** address engraving font review (DELIV-2110) ([4f393a6](https://github.com/liquidcommerce/cloud-sdk/commit/4f393a658daec858964527aaf8477012ecf6ceb9))


### Features

* **types:** engraving font types (DELIV-2110) ([44f7e5d](https://github.com/liquidcommerce/cloud-sdk/commit/44f7e5d73b255841690cc5df4c8afb74455c6a11))

# [1.10.0-beta.14](https://github.com/liquidcommerce/cloud-sdk/compare/v1.10.0-beta.13...v1.10.0-beta.14) (2026-09-29)


### Bug Fixes

* **types:** address engraving font review (DELIV-2110) ([4f393a6](https://github.com/liquidcommerce/cloud-sdk/commit/4f393a658daec858964527aaf8477012ecf6ceb9))


### Features

* **types:** engraving font types (DELIV-2110) ([44f7e5d](https://github.com/liquidcommerce/cloud-sdk/commit/44f7e5d73b255841690cc5df4c8afb74455c6a11))

# [1.18.0](https://github.com/liquidcommerce/cloud-sdk/compare/v1.17.0...v1.18.0) (2026-09-22)


### Features

* **catalog:** add typed composition and location-context clients (MAR-233) ([#164](https://github.com/liquidcommerce/cloud-sdk/issues/164)) ([a44c100](https://github.com/liquidcommerce/cloud-sdk/commit/a44c100f93dffe5e3a5a21c065717ca4ac86db89))

# [1.17.0](https://github.com/liquidcommerce/cloud-sdk/compare/v1.16.0...v1.17.0) (2026-09-10)


### Bug Fixes

* **catalog:** let the server own pageSize lower-bound clamping ([876ca9c](https://github.com/liquidcommerce/cloud-sdk/commit/876ca9cecdbe642026021f854421479ae08b1392))
* **catalog:** terminate product iteration on an empty-string cursor ([3d1112e](https://github.com/liquidcommerce/cloud-sdk/commit/3d1112e38cddd1584709d779a6a926ccde68fe7b))


### Features

* **catalog:** add listProducts/iterateProducts for partner catalog enumeration ([8371ba0](https://github.com/liquidcommerce/cloud-sdk/commit/8371ba0119c6e3f9f0b80ab7c549a631c1b27266)), closes [#162](https://github.com/liquidcommerce/cloud-sdk/issues/162)

# [1.16.0](https://github.com/liquidcommerce/cloud-sdk/compare/v1.15.0...v1.16.0) (2026-09-08)


### Features

* **catalog:** add catalog.autocomplete for search-as-you-type suggestions ([#163](https://github.com/liquidcommerce/cloud-sdk/issues/163)) ([1927ab8](https://github.com/liquidcommerce/cloud-sdk/commit/1927ab89dd1fe12f371ebb407753b40944d08524))

# [1.15.0](https://github.com/liquidcommerce/cloud-sdk/compare/v1.14.0...v1.15.0) (2026-08-27)


### Bug Fixes

* **catalog:** validate delivery-first boolean ([44806b6](https://github.com/liquidcommerce/cloud-sdk/commit/44806b613347f766cda4f2adeac16d4acc78bb0e))


### Features

* **catalog:** support delivery-first search intent ([066252c](https://github.com/liquidcommerce/cloud-sdk/commit/066252ccf95d1d7ca3743bbc3680a0692a38df01))

# [1.10.0-beta.13](https://github.com/liquidcommerce/cloud-sdk/compare/v1.10.0-beta.12...v1.10.0-beta.13) (2026-08-27)


### Bug Fixes

* **catalog:** validate delivery-first boolean ([44806b6](https://github.com/liquidcommerce/cloud-sdk/commit/44806b613347f766cda4f2adeac16d4acc78bb0e))


### Features

* **catalog:** support delivery-first search intent ([066252c](https://github.com/liquidcommerce/cloud-sdk/commit/066252ccf95d1d7ca3743bbc3680a0692a38df01))

# [1.14.0](https://github.com/liquidcommerce/cloud-sdk/compare/v1.13.0...v1.14.0) (2026-08-21)


### Features

* **catalog:** type default, price and catPath on IProductSize ([ef9ceba](https://github.com/liquidcommerce/cloud-sdk/commit/ef9ceba1ce53712c9ee630fe6c37baf15841c8ba)), closes [cloud#929](https://github.com/cloud/issues/929) [cloud#929](https://github.com/cloud/issues/929) [#156](https://github.com/liquidcommerce/cloud-sdk/issues/156)

# [1.13.0](https://github.com/liquidcommerce/cloud-sdk/compare/v1.12.1...v1.13.0) (2026-07-29)


### Features

* support Places session tokens ([3498a49](https://github.com/liquidcommerce/cloud-sdk/commit/3498a498660b89234a70e463284b86ccd081af4c))

# [1.10.0-beta.12](https://github.com/liquidcommerce/cloud-sdk/compare/v1.10.0-beta.11...v1.10.0-beta.12) (2026-08-21)


### Features

* **catalog:** type default, price and catPath on IProductSize ([ef9ceba](https://github.com/liquidcommerce/cloud-sdk/commit/ef9ceba1ce53712c9ee630fe6c37baf15841c8ba)), closes [cloud#929](https://github.com/cloud/issues/929) [#156](https://github.com/liquidcommerce/cloud-sdk/issues/156)

# [1.10.0-beta.11](https://github.com/liquidcommerce/cloud-sdk/compare/v1.10.0-beta.10...v1.10.0-beta.11) (2026-07-29)


### Features

* support Places session tokens ([3498a49](https://github.com/liquidcommerce/cloud-sdk/commit/3498a498660b89234a70e463284b86ccd081af4c))

## [1.12.1](https://github.com/liquidcommerce/cloud-sdk/compare/v1.12.0...v1.12.1) (2026-05-27)


### Bug Fixes

* **env:** add ENV_BETA to environment variables and constants ([b3046b4](https://github.com/liquidcommerce/cloud-sdk/commit/b3046b41f8ff943df5f9b837d683352fdf33d3f5))
* **env:** update NODE_ENV to include 'beta' option ([b95fae9](https://github.com/liquidcommerce/cloud-sdk/commit/b95fae9cf378204c9822cf46b84744d4f848fa1e))

### Bug Fixes

- **env:** update NODE_ENV to include 'beta' option ([b95fae9](https://github.com/liquidcommerce/cloud-sdk/commit/b95fae9cf378204c9822cf46b84744d4f848fa1e))

### Bug Fixes

- **env:** add ENV_BETA to environment variables and constants ([b3046b4](https://github.com/liquidcommerce/cloud-sdk/commit/b3046b41f8ff943df5f9b837d683352fdf33d3f5))

- **bopis:** let empty state pass when not US ([56fb88a](https://github.com/liquidcommerce/cloud-sdk/commit/56fb88a38dbf9e1e4959b1999d66eae992e638a0))

### Features

- **checkout:** add isInternationalAllowed to ICheckoutPrepareResponse ([ed9e11d](https://github.com/liquidcommerce/cloud-sdk/commit/ed9e11d920b70da6f91ca07368659033ce24e874))

### Bug Fixes

- **bopis:** let empty state pass when not US ([56fb88a](https://github.com/liquidcommerce/cloud-sdk/commit/56fb88a38dbf9e1e4959b1999d66eae992e638a0))

### Features

- **checkout:** add isInternationalAllowed to ICheckoutPrepareResponse ([ed9e11d](https://github.com/liquidcommerce/cloud-sdk/commit/ed9e11d920b70da6f91ca07368659033ce24e874))

### Bug Fixes

- **bopis:** unify bopis types ([4d7df1e](https://github.com/liquidcommerce/cloud-sdk/commit/4d7df1e7e976e4d6864b3a2cc07175419b4d5171))

- **bopis:** unify bopis types ([4d7df1e](https://github.com/liquidcommerce/cloud-sdk/commit/4d7df1e7e976e4d6864b3a2cc07175419b4d5171))

### Features

- **bopis:** update interfaces to support bopis & events ([9cc5e30](https://github.com/liquidcommerce/cloud-sdk/commit/9cc5e3049b825aebfc9b4da695dbfa14cbda4dcd))
- **payment:** add 3D Secure support for new services ([5dfdbe5](https://github.com/liquidcommerce/cloud-sdk/commit/5dfdbe5e2903bf7ede2d6bc77d3feb1ba6d1c3eb))

### Features

- **bopis:** update interfaces to support bopis & events ([9cc5e30](https://github.com/liquidcommerce/cloud-sdk/commit/9cc5e3049b825aebfc9b4da695dbfa14cbda4dcd))

### Features

- **payment:** add 3D Secure support for new services ([5dfdbe5](https://github.com/liquidcommerce/cloud-sdk/commit/5dfdbe5e2903bf7ede2d6bc77d3feb1ba6d1c3eb))

### Bug Fixes

- **cart:** added isRequired engraving in ICartItemEngraving ([22eadaf](https://github.com/liquidcommerce/cloud-sdk/commit/22eadaf4de5773d3d66f4391c8b15e8b2a7346de))

# [1.10.1](https://github.com/liquidcommerce/cloud-sdk/compare/v1.10.0...v1.10.1) (2026-04-09)

### Bug Fixes

- **cart:** added isRequired engraving in ICartItemEngraving ([22eadaf](https://github.com/liquidcommerce/cloud-sdk/commit/22eadaf4de5773d3d66f4391c8b15e8b2a7346de))

### Features

- **engraving:** added engraving isRequired field ([714a81e](https://github.com/liquidcommerce/cloud-sdk/commit/714a81e2203cf32ddbceff366cf32bd718d527d8))

# [1.10.0](https://github.com/liquidcommerce/cloud-sdk/compare/v1.9.3...v1.10.0) (2026-04-02)

### Bug Fixes

- **search-categories:** add SDK version and deprecate taxonomy ([eed7622](https://github.com/liquidcommerce/cloud-sdk/commit/eed762243393112e3f4633f4ae61ee1c67c3dd16))

## [1.9.3-beta.2](https://github.com/liquidcommerce/cloud-sdk/compare/v1.9.3-beta.1...v1.9.3-beta.2) (2026-03-03)

### Bug Fixes

- **build:** run pnpm update for adding package loc updates ([078606b](https://github.com/liquidcommerce/cloud-sdk/commit/078606bab1e0bf7bc4323e606742097823683d64))
- **build:** update Node.js version to 22 and bump pnpm to 10.30.3 ([287226f](https://github.com/liquidcommerce/cloud-sdk/commit/287226f572a1437c11220b0a52bde9c8af738ed7))
- **constants:** handle undefined environment variables for base URLs ([22c0377](https://github.com/liquidcommerce/cloud-sdk/commit/22c0377e9162d0fadf91fdacbf5dbdc75e9b894e))
- **constants:** specify string type for environment variable URLs ([e0e3ff6](https://github.com/liquidcommerce/cloud-sdk/commit/e0e3ff6816f53c68dc3815ba08c160aa3dd5ba6b))
- **dependencies:** bump dev dependencies version and use biome ([dc005d9](https://github.com/liquidcommerce/cloud-sdk/commit/dc005d98a10093a6fc082fc858b2b031031209ac))
- **dependencies:** update terser plugin import and bump stripe-js version ([ea63afb](https://github.com/liquidcommerce/cloud-sdk/commit/ea63afbb61c18610403fd14ea6243d0bcd5a5aed))
- **formatting:** standardize code formatting and improve readability ([4eeefa4](https://github.com/liquidcommerce/cloud-sdk/commit/4eeefa47350c9c913e4868000a694dcbf01c13b9))
- **lint:** adjust biome rules for complexity and unused members ([db8af31](https://github.com/liquidcommerce/cloud-sdk/commit/db8af31fb179223ff4c064807d84968a69c99d66))
- **search-categories:** add SDK version and deprecate taxonomy ([eed7622](https://github.com/liquidcommerce/cloud-sdk/commit/eed762243393112e3f4633f4ae61ee1c67c3dd16))

### Features

- **engraving:** added engraving isRequired field ([714a81e](https://github.com/liquidcommerce/cloud-sdk/commit/714a81e2203cf32ddbceff366cf32bd718d527d8))

## [1.9.3](https://github.com/liquidcommerce/cloud-sdk/compare/v1.9.2...v1.9.3) (2025-12-24)

### Bug Fixes

- **deploy:** update NPM token reference in deploy workflow ([f828ea8](https://github.com/liquidcommerce/cloud-sdk/commit/f828ea83c2c88e0446a76a77ff0694c025f39a7d))
- **orders:** update orders api interfaces ([#125](https://github.com/liquidcommerce/cloud-sdk/issues/125)) ([af98add](https://github.com/liquidcommerce/cloud-sdk/commit/af98addbac71ed6a297224ed1307a281edb72bfd))
- **retailer-interface:** extend address type to include coordinates ([7dd8488](https://github.com/liquidcommerce/cloud-sdk/commit/7dd8488740bf0c7cc6c6f49539e93ce303d476ab))

## [1.9.3-beta.1](https://github.com/liquidcommerce/cloud-sdk/compare/v1.9.2...v1.9.3-beta.1) (2025-12-24)

### Bug Fixes

- **deploy:** update NPM token reference in deploy workflow ([f828ea8](https://github.com/liquidcommerce/cloud-sdk/commit/f828ea83c2c88e0446a76a77ff0694c025f39a7d))
- **orders:** update orders api interfaces ([#125](https://github.com/liquidcommerce/cloud-sdk/issues/125)) ([af98add](https://github.com/liquidcommerce/cloud-sdk/commit/af98addbac71ed6a297224ed1307a281edb72bfd))
- **retailer-interface:** extend address type to include coordinates ([7dd8488](https://github.com/liquidcommerce/cloud-sdk/commit/7dd8488740bf0c7cc6c6f49539e93ce303d476ab))

## [1.9.2](https://github.com/liquidcommerce/cloud-sdk/compare/v1.9.1...v1.9.2) (2025-11-26)

### Bug Fixes

- **expectation:** add missing optional engraving property to IRetailerExpectation interface ([8ae1acb](https://github.com/liquidcommerce/cloud-sdk/commit/8ae1acbdcc87a9f60cd06d3766daa4bd9b012dbd))
- **payment:** correct theme spelling in IPaymentElementConfig and add new checkout error ([f286d21](https://github.com/liquidcommerce/cloud-sdk/commit/f286d215d2fc436c35c4c0b4b704ad760df0389c))
- **retailer/checkout:** add retailer missing fields and promo code checkout events ([a9029cc](https://github.com/liquidcommerce/cloud-sdk/commit/a9029ccc23d94ae150e480a410a7239b77412e17))

## [1.9.1](https://github.com/liquidcommerce/cloud-sdk/compare/v1.9.0...v1.9.1) (2025-09-04)

### Bug Fixes

- **checkout:** add retailer promo and gift card allowance properties ([a85591f](https://github.com/liquidcommerce/cloud-sdk/commit/a85591fe17ff363b3cece767dede968a82924736))
- **payment-session-v2:** update environment variable and adjust return value ([3290c0b](https://github.com/liquidcommerce/cloud-sdk/commit/3290c0b2061c450e7ba9276790f22af63ccf02db))

# [1.9.0](https://github.com/liquidcommerce/cloud-sdk/compare/v1.8.1...v1.9.0) (2025-08-14)

### Bug Fixes

- **cart:** change discount field in ICartAttributesPromoCode to required ([08d1920](https://github.com/liquidcommerce/cloud-sdk/commit/08d1920972c9ec70a0b673169aa70b6948bbd531))
- **checkout:** add validation for gift message length in giftOptions ([c32a318](https://github.com/liquidcommerce/cloud-sdk/commit/c32a3180f1d121abd762892bbe410b97b7e59223))
- **checkout:** update error message for gift message length validation ([37f8061](https://github.com/liquidcommerce/cloud-sdk/commit/37f80618d0566c320e35594359988d778d17320e))

### Features

- **cart:** add max quantity exceeded error codes to CART_EVENT_ENUM and ENUM_CHECKOUT_STATUS_CODE_ERROR ([b82d53d](https://github.com/liquidcommerce/cloud-sdk/commit/b82d53d4393a9465c481a67e8e68ef5ad6631820))
- **cart:** add optional discount field to ICartAttributesPromoCode interface ([78d51b2](https://github.com/liquidcommerce/cloud-sdk/commit/78d51b211d0f28270fac07d520ad1e179075135c))
- **catalog:** add additionalInformation field to IProduct interface and update error messages in ENUM_CHECKOUT_STATUS_CODE ([cbc8fce](https://github.com/liquidcommerce/cloud-sdk/commit/cbc8fce92e5b9586294b57ceef8af9301ac5a8b0))
- **catalog:** add optional maxQuantityPerOrder field to IProductSizeAttributes interface ([6f87559](https://github.com/liquidcommerce/cloud-sdk/commit/6f87559f0dee3441f1a7f7219837375ef20f82c5))
- **checkout:** add new error codes and update checkout event interface ([83ec210](https://github.com/liquidcommerce/cloud-sdk/commit/83ec2102124d445a15ec9ab8f50e905beec70283))
- **enums:** added RETAILER_ONDEMAND_HOURS_NOT_AVAILABLE enum on CART_EVENT_ENUM ([29fad73](https://github.com/liquidcommerce/cloud-sdk/commit/29fad73c1a6c31de78e4e2e8c51ed005c0b075b8))
- **payment:** add optional variables property to appearance configuration ([e2a3385](https://github.com/liquidcommerce/cloud-sdk/commit/e2a3385606f02c5d5eafa58236237cda731751cf))
- **payment:** update appearance configuration to include optional variables for styling ([41471f0](https://github.com/liquidcommerce/cloud-sdk/commit/41471f0ee41456bf3eb51eaa7155365df41fdc15))

# [1.9.0-beta.4](https://github.com/liquidcommerce/cloud-sdk/compare/v1.9.0-beta.3...v1.9.0-beta.4) (2025-08-12)

### Features

- **catalog:** add additionalInformation field to IProduct interface and update error messages in ENUM_CHECKOUT_STATUS_CODE ([cbc8fce](https://github.com/liquidcommerce/cloud-sdk/commit/cbc8fce92e5b9586294b57ceef8af9301ac5a8b0))

# [1.9.0-beta.3](https://github.com/liquidcommerce/cloud-sdk/compare/v1.9.0-beta.2...v1.9.0-beta.3) (2025-08-06)

### Features

- **payment:** add optional variables property to appearance configuration ([e2a3385](https://github.com/liquidcommerce/cloud-sdk/commit/e2a3385606f02c5d5eafa58236237cda731751cf))
- **payment:** update appearance configuration to include optional variables for styling ([41471f0](https://github.com/liquidcommerce/cloud-sdk/commit/41471f0ee41456bf3eb51eaa7155365df41fdc15))

# [1.9.0-beta.2](https://github.com/liquidcommerce/cloud-sdk/compare/v1.9.0-beta.1...v1.9.0-beta.2) (2025-08-06)

### Bug Fixes

- **checkout:** add validation for gift message length in giftOptions ([c32a318](https://github.com/liquidcommerce/cloud-sdk/commit/c32a3180f1d121abd762892bbe410b97b7e59223))
- **checkout:** update error message for gift message length validation ([37f8061](https://github.com/liquidcommerce/cloud-sdk/commit/37f80618d0566c320e35594359988d778d17320e))

# [1.9.0-beta.1](https://github.com/liquidcommerce/cloud-sdk/compare/v1.8.1-beta.1...v1.9.0-beta.1) (2025-07-02)

### Bug Fixes

- **cart:** change discount field in ICartAttributesPromoCode to required ([08d1920](https://github.com/liquidcommerce/cloud-sdk/commit/08d1920972c9ec70a0b673169aa70b6948bbd531))

### Features

- **cart:** add max quantity exceeded error codes to CART_EVENT_ENUM and ENUM_CHECKOUT_STATUS_CODE_ERROR ([b82d53d](https://github.com/liquidcommerce/cloud-sdk/commit/b82d53d4393a9465c481a67e8e68ef5ad6631820))
- **cart:** add optional discount field to ICartAttributesPromoCode interface ([78d51b2](https://github.com/liquidcommerce/cloud-sdk/commit/78d51b211d0f28270fac07d520ad1e179075135c))
- **catalog:** add optional maxQuantityPerOrder field to IProductSizeAttributes interface ([6f87559](https://github.com/liquidcommerce/cloud-sdk/commit/6f87559f0dee3441f1a7f7219837375ef20f82c5))
- **checkout:** add new error codes and update checkout event interface ([83ec210](https://github.com/liquidcommerce/cloud-sdk/commit/83ec2102124d445a15ec9ab8f50e905beec70283))
- **enums:** added RETAILER_ONDEMAND_HOURS_NOT_AVAILABLE enum on CART_EVENT_ENUM ([29fad73](https://github.com/liquidcommerce/cloud-sdk/commit/29fad73c1a6c31de78e4e2e8c51ed005c0b075b8))

## [1.8.1-beta.1](https://github.com/liquidcommerce/cloud-sdk/compare/v1.8.0...v1.8.1-beta.1) (2025-06-18)

### Bug Fixes

- **readme:** update auth example and improve payment flow details ([88bf241](https://github.com/liquidcommerce/cloud-sdk/commit/88bf241bf5fae0674c2644768391b7c0eb0874d8))

# [1.8.0-beta.2](https://github.com/liquidcommerce/cloud-sdk/compare/v1.8.0-beta.1...v1.8.0-beta.2) (2025-06-18)

### Bug Fixes

- **readme:** update auth example and improve payment flow details ([88bf241](https://github.com/liquidcommerce/cloud-sdk/commit/88bf241bf5fae0674c2644768391b7c0eb0874d8))

# [1.8.0-beta.1](https://github.com/liquidcommerce/cloud-sdk/compare/v1.7.0...v1.8.0-beta.1) (2025-06-17)

### Features

- **docs:** expand Payment Element and delivery instructions in README ([0df9cb3](https://github.com/liquidcommerce/cloud-sdk/commit/0df9cb362a7d7ae2927c58c94f02837882284dd2))

# [1.7.0-beta.4](https://github.com/liquidcommerce/cloud-sdk/compare/v1.7.0-beta.3...v1.7.0-beta.4) (2025-06-17)

### Bug Fixes

- add arizona state ([9fc2310](https://github.com/liquidcommerce/cloud-sdk/commit/9fc2310faa372ee496d8158f5c548c28a73608da))
- added some comments ([e2d6675](https://github.com/liquidcommerce/cloud-sdk/commit/e2d66752cab5fb32229821171758fbef8db157f0))
- **auth-service:** error response object ([69963a5](https://github.com/liquidcommerce/cloud-sdk/commit/69963a55844906d56b775c880cb354ce5f7aa733))
- **auth:** remove static singleton pattern from AuthenticatedService ([0f8983b](https://github.com/liquidcommerce/cloud-sdk/commit/0f8983bf5b4d9089985ffd99b1a1af2db2253ace))
- **core,interfaces:** improve presale attribute ([26af1ad](https://github.com/liquidcommerce/cloud-sdk/commit/26af1adb6abc80d67c98c3ef4f6651c13fdb6922))
- **core,interfaces:** improve readability with enhanced formatting and import structure ([628c87b](https://github.com/liquidcommerce/cloud-sdk/commit/628c87b2ac840d3315049945ad4dfb6b5810d7f9))
- **demo:** replace hardcoded API keys with placeholders ([253d4d8](https://github.com/liquidcommerce/cloud-sdk/commit/253d4d8eea9182b9be154bf7419c7f702a906380))
- **demo:** update environment to stage for SDK initialization ([7080a58](https://github.com/liquidcommerce/cloud-sdk/commit/7080a58741c916a1e74215473b63e4a923cfe889))
- **interface:** addressComponent response name ([d04990e](https://github.com/liquidcommerce/cloud-sdk/commit/d04990e7221e366958ad29faaa6a631165f63b89))
- **interface:** checkoutItem and cartItem interface update ([feead55](https://github.com/liquidcommerce/cloud-sdk/commit/feead55e535b7c534a6ac24cf9d378a3c76a33df))
- **interfaces, enums:** updated interfaces and enums related to presale ([a53c12b](https://github.com/liquidcommerce/cloud-sdk/commit/a53c12b36801d12e5aa495d2cfcc6d4cf8b5268b))
- **interfaces:** implement retailer fulfillment shipping min ([188dacb](https://github.com/liquidcommerce/cloud-sdk/commit/188dacb83038358474a63717e141b967b0701a9c))
- **presale:** removed internally used types ([dd21ebb](https://github.com/liquidcommerce/cloud-sdk/commit/dd21ebb54ac95e76e856fe0852ae1917806c1e0b))
- **presale:** updated date type ([c1cc4f8](https://github.com/liquidcommerce/cloud-sdk/commit/c1cc4f8e63f1a7dfe8ad38f65b9341565eaee6e9))
- **readme:** authentication readme docs ([7967b59](https://github.com/liquidcommerce/cloud-sdk/commit/7967b59c8df5602fbc53637a1bab917fcb11db2b))
- **README:** update readme file ([60899a5](https://github.com/liquidcommerce/cloud-sdk/commit/60899a555584c799affc5f33419476004394aa00))
- **webhook-test:** webhook test and refactor ([3620f49](https://github.com/liquidcommerce/cloud-sdk/commit/3620f4958c0e79c0129977d503186621d985029b))

### Features

- **docs:** expand Payment Element and delivery instructions in README ([0df9cb3](https://github.com/liquidcommerce/cloud-sdk/commit/0df9cb362a7d7ae2927c58c94f02837882284dd2))

# [1.7.0-beta.3](https://github.com/liquidcommerce/cloud-sdk/compare/v1.7.0-beta.2...v1.7.0-beta.3) (2025-06-17)

### Features

- **payment:** add payment session confirmation and enhance theme support ([ee05c36](https://github.com/liquidcommerce/cloud-sdk/commit/ee05c36a7663c1e759ac6b39875c7682d6c0c2eb))

# [1.7.0-beta.2](https://github.com/liquidcommerce/cloud-sdk/compare/v1.7.0-beta.1...v1.7.0-beta.2) (2025-06-10)

### Bug Fixes

- **auth:** remove static singleton pattern from AuthenticatedService ([0f8983b](https://github.com/liquidcommerce/cloud-sdk/commit/0f8983bf5b4d9089985ffd99b1a1af2db2253ace))

# [1.7.0-beta.1](https://github.com/liquidcommerce/cloud-sdk/compare/v1.6.0...v1.7.0-beta.1) (2025-06-10)

### Bug Fixes

- add arizona state ([9fc2310](https://github.com/liquidcommerce/cloud-sdk/commit/9fc2310faa372ee496d8158f5c548c28a73608da))
- added some comments ([e2d6675](https://github.com/liquidcommerce/cloud-sdk/commit/e2d66752cab5fb32229821171758fbef8db157f0))
- **auth-service:** error response object ([69963a5](https://github.com/liquidcommerce/cloud-sdk/commit/69963a55844906d56b775c880cb354ce5f7aa733))
- **core,interfaces:** improve presale attribute ([26af1ad](https://github.com/liquidcommerce/cloud-sdk/commit/26af1adb6abc80d67c98c3ef4f6651c13fdb6922))
- **core,interfaces:** improve readability with enhanced formatting and import structure ([628c87b](https://github.com/liquidcommerce/cloud-sdk/commit/628c87b2ac840d3315049945ad4dfb6b5810d7f9))
- **demo:** replace hardcoded API keys with placeholders ([253d4d8](https://github.com/liquidcommerce/cloud-sdk/commit/253d4d8eea9182b9be154bf7419c7f702a906380))
- **demo:** update environment to stage for SDK initialization ([7080a58](https://github.com/liquidcommerce/cloud-sdk/commit/7080a58741c916a1e74215473b63e4a923cfe889))
- **interface:** addressComponent response name ([d04990e](https://github.com/liquidcommerce/cloud-sdk/commit/d04990e7221e366958ad29faaa6a631165f63b89))
- **interface:** checkoutItem and cartItem interface update ([feead55](https://github.com/liquidcommerce/cloud-sdk/commit/feead55e535b7c534a6ac24cf9d378a3c76a33df))
- **interfaces, enums:** updated interfaces and enums related to presale ([a53c12b](https://github.com/liquidcommerce/cloud-sdk/commit/a53c12b36801d12e5aa495d2cfcc6d4cf8b5268b))
- **interfaces:** implement retailer fulfillment shipping min ([188dacb](https://github.com/liquidcommerce/cloud-sdk/commit/188dacb83038358474a63717e141b967b0701a9c))
- **presale:** removed internally used types ([dd21ebb](https://github.com/liquidcommerce/cloud-sdk/commit/dd21ebb54ac95e76e856fe0852ae1917806c1e0b))
- **presale:** updated date type ([c1cc4f8](https://github.com/liquidcommerce/cloud-sdk/commit/c1cc4f8e63f1a7dfe8ad38f65b9341565eaee6e9))
- **readme:** authentication readme docs ([7967b59](https://github.com/liquidcommerce/cloud-sdk/commit/7967b59c8df5602fbc53637a1bab917fcb11db2b))
- **README:** update readme file ([60899a5](https://github.com/liquidcommerce/cloud-sdk/commit/60899a555584c799affc5f33419476004394aa00))
- **webhook-test:** webhook test and refactor ([3620f49](https://github.com/liquidcommerce/cloud-sdk/commit/3620f4958c0e79c0129977d503186621d985029b))

### Features

- add API key to headers in authenticated service and update webhook method parameter description ([57ca571](https://github.com/liquidcommerce/cloud-sdk/commit/57ca571f5efca870a6c403f84b0ce1dea6666214))
- add ENUM_ORDER_SYSTEM and update order interfaces for consistency ([dafc2bb](https://github.com/liquidcommerce/cloud-sdk/commit/dafc2bb935dd429ecd7b96240e595d8cd1a3ad7c))
- add webhook service and update documentation ([f5cc68c](https://github.com/liquidcommerce/cloud-sdk/commit/f5cc68c3098fed54cac78cb2a6f9ced6cabb2ca7))
- add webhook tab and test functionality ([7e0cfb7](https://github.com/liquidcommerce/cloud-sdk/commit/7e0cfb7ceb58e4250024ee8219565a14324ba948))
- **cart-helper:** adjust part number validation logic ([7ee8a8b](https://github.com/liquidcommerce/cloud-sdk/commit/7ee8a8b150bf6ebb15a41eaa48f75fdde7282059))
- **cart:** add presale attribute to ICartItemAttributes and IProductPresale interface ([51e1e93](https://github.com/liquidcommerce/cloud-sdk/commit/51e1e93236099725b00173dafec4f48ee98f2206))
- **checkout:** add gift card validation and update related interfaces ([fbf6722](https://github.com/liquidcommerce/cloud-sdk/commit/fbf6722297f6cc090d261ddfe1548df7b5e2dbcf))
- **client:** add payment session handling and enhance auth functionality ([5707f4b](https://github.com/liquidcommerce/cloud-sdk/commit/5707f4b1e14dd279a5e1bc041aa2719ab976505d))
- enhance webhook testing functionality and update documentation ([81ad69a](https://github.com/liquidcommerce/cloud-sdk/commit/81ad69ae64038ca68ad1d17e0a8c60919e684513))
- **enums:** add new error codes for coupon validation ([0a753d4](https://github.com/liquidcommerce/cloud-sdk/commit/0a753d49c7140fef856920da069520d49e2bc291))
- **filters:** add presale filter and refactor engraving validation ([1be292f](https://github.com/liquidcommerce/cloud-sdk/commit/1be292f868222216d017cb323777492814c54244))
- implement order authentication service and related client functionality ([79cfb4d](https://github.com/liquidcommerce/cloud-sdk/commit/79cfb4df21c02ad74f891037f139f2a6f7c2c2fe))
- **interface:** product price information ([672ffb1](https://github.com/liquidcommerce/cloud-sdk/commit/672ffb1d340e91d0281786abccc2181f66a21faa))
- order api ([23725a7](https://github.com/liquidcommerce/cloud-sdk/commit/23725a7948bb0884a11ff378ca620beddb50a454))
- remove mskus ([8344246](https://github.com/liquidcommerce/cloud-sdk/commit/8344246acb25c89ae24a6104206ecba74287586e))
- **rollup:** enhance build config with environment-based plugins and sourcemaps in dev mode ([28af620](https://github.com/liquidcommerce/cloud-sdk/commit/28af620d445679fabe1cde5e16add5509b93edd3))
- **search:** implement retailer filter ([ad9d4e8](https://github.com/liquidcommerce/cloud-sdk/commit/ad9d4e866d7be1442677a4e1a7f3da1f0bd23c63))
- update API keys to placeholders and change environment to dev ([b12eccb](https://github.com/liquidcommerce/cloud-sdk/commit/b12eccbc1b902603db99487c129aebb28f85c2a4))
- update interfaces & add comments ([3dbf323](https://github.com/liquidcommerce/cloud-sdk/commit/3dbf3234e2c15ed886d69321f5fc6b9e76552402))
- update webhook test method to accept an optional endpoint parameter ([a9a767d](https://github.com/liquidcommerce/cloud-sdk/commit/a9a767d621e43241911787835aa2672dea8bbb13))

# [1.6.0-beta.16](https://github.com/liquidcommerce/cloud-sdk/compare/v1.6.0-beta.15...v1.6.0-beta.16) (2025-05-06)

### Bug Fixes

- **interface:** checkoutItem and cartItem interface update ([feead55](https://github.com/liquidcommerce/cloud-sdk/commit/feead55e535b7c534a6ac24cf9d378a3c76a33df))
- **readme:** authentication readme docs ([7967b59](https://github.com/liquidcommerce/cloud-sdk/commit/7967b59c8df5602fbc53637a1bab917fcb11db2b))
- **README:** update readme file ([60899a5](https://github.com/liquidcommerce/cloud-sdk/commit/60899a555584c799affc5f33419476004394aa00))
- **webhook-test:** webhook test and refactor ([3620f49](https://github.com/liquidcommerce/cloud-sdk/commit/3620f4958c0e79c0129977d503186621d985029b))

### Features

- add API key to headers in authenticated service and update webhook method parameter description ([57ca571](https://github.com/liquidcommerce/cloud-sdk/commit/57ca571f5efca870a6c403f84b0ce1dea6666214))
- add ENUM_ORDER_SYSTEM and update order interfaces for consistency ([dafc2bb](https://github.com/liquidcommerce/cloud-sdk/commit/dafc2bb935dd429ecd7b96240e595d8cd1a3ad7c))
- add webhook service and update documentation ([f5cc68c](https://github.com/liquidcommerce/cloud-sdk/commit/f5cc68c3098fed54cac78cb2a6f9ced6cabb2ca7))
- add webhook tab and test functionality ([7e0cfb7](https://github.com/liquidcommerce/cloud-sdk/commit/7e0cfb7ceb58e4250024ee8219565a14324ba948))
- enhance webhook testing functionality and update documentation ([81ad69a](https://github.com/liquidcommerce/cloud-sdk/commit/81ad69ae64038ca68ad1d17e0a8c60919e684513))
- implement order authentication service and related client functionality ([79cfb4d](https://github.com/liquidcommerce/cloud-sdk/commit/79cfb4df21c02ad74f891037f139f2a6f7c2c2fe))
- order api ([23725a7](https://github.com/liquidcommerce/cloud-sdk/commit/23725a7948bb0884a11ff378ca620beddb50a454))
- remove mskus ([8344246](https://github.com/liquidcommerce/cloud-sdk/commit/8344246acb25c89ae24a6104206ecba74287586e))
- update API keys to placeholders and change environment to dev ([b12eccb](https://github.com/liquidcommerce/cloud-sdk/commit/b12eccbc1b902603db99487c129aebb28f85c2a4))
- update interfaces & add comments ([3dbf323](https://github.com/liquidcommerce/cloud-sdk/commit/3dbf3234e2c15ed886d69321f5fc6b9e76552402))
- update webhook test method to accept an optional endpoint parameter ([a9a767d](https://github.com/liquidcommerce/cloud-sdk/commit/a9a767d621e43241911787835aa2672dea8bbb13))

# [1.6.0-beta.15](https://github.com/liquidcommerce/cloud-sdk/compare/v1.6.0-beta.14...v1.6.0-beta.15) (2025-03-17)

### Bug Fixes

- **auth-service:** error response object ([69963a5](https://github.com/liquidcommerce/cloud-sdk/commit/69963a55844906d56b775c880cb354ce5f7aa733))

# [1.6.0-beta.14](https://github.com/liquidcommerce/cloud-sdk/compare/v1.6.0-beta.13...v1.6.0-beta.14) (2025-03-13)

### Bug Fixes

- added some comments ([e2d6675](https://github.com/liquidcommerce/cloud-sdk/commit/e2d66752cab5fb32229821171758fbef8db157f0))
- **interface:** addressComponent response name ([d04990e](https://github.com/liquidcommerce/cloud-sdk/commit/d04990e7221e366958ad29faaa6a631165f63b89))

# [1.6.0-beta.13](https://github.com/liquidcommerce/cloud-sdk/compare/v1.6.0-beta.12...v1.6.0-beta.13) (2025-03-06)

### Bug Fixes

- add arizona state ([9fc2310](https://github.com/liquidcommerce/cloud-sdk/commit/9fc2310faa372ee496d8158f5c548c28a73608da))

# [1.6.0-beta.12](https://github.com/liquidcommerce/cloud-sdk/compare/v1.6.0-beta.11...v1.6.0-beta.12) (2025-02-19)

### Features

- **interface:** product price information ([672ffb1](https://github.com/liquidcommerce/cloud-sdk/commit/672ffb1d340e91d0281786abccc2181f66a21faa))

# [1.6.0-beta.11](https://github.com/liquidcommerce/cloud-sdk/compare/v1.6.0-beta.10...v1.6.0-beta.11) (2025-02-11)

### Bug Fixes

- **interfaces, enums:** updated interfaces and enums related to presale ([a53c12b](https://github.com/liquidcommerce/cloud-sdk/commit/a53c12b36801d12e5aa495d2cfcc6d4cf8b5268b))
- **presale:** removed internally used types ([dd21ebb](https://github.com/liquidcommerce/cloud-sdk/commit/dd21ebb54ac95e76e856fe0852ae1917806c1e0b))
- **presale:** updated date type ([c1cc4f8](https://github.com/liquidcommerce/cloud-sdk/commit/c1cc4f8e63f1a7dfe8ad38f65b9341565eaee6e9))

# [1.6.0-beta.10](https://github.com/liquidcommerce/cloud-sdk/compare/v1.6.0-beta.9...v1.6.0-beta.10) (2024-12-17)

### Features

- **cart-helper:** adjust part number validation logic ([7ee8a8b](https://github.com/liquidcommerce/cloud-sdk/commit/7ee8a8b150bf6ebb15a41eaa48f75fdde7282059))

# [1.6.0-beta.9](https://github.com/liquidcommerce/cloud-sdk/compare/v1.6.0-beta.8...v1.6.0-beta.9) (2024-12-13)

### Features

- **checkout:** add gift card validation and update related interfaces ([fbf6722](https://github.com/liquidcommerce/cloud-sdk/commit/fbf6722297f6cc090d261ddfe1548df7b5e2dbcf))

# [1.6.0-beta.8](https://github.com/liquidcommerce/cloud-sdk/compare/v1.6.0-beta.7...v1.6.0-beta.8) (2024-12-04)

### Features

- **enums:** add new error codes for coupon validation ([0a753d4](https://github.com/liquidcommerce/cloud-sdk/commit/0a753d49c7140fef856920da069520d49e2bc291))

# [1.6.0-beta.7](https://github.com/liquidcommerce/cloud-sdk/compare/v1.6.0-beta.6...v1.6.0-beta.7) (2024-11-26)

### Features

- **search:** implement retailer filter ([ad9d4e8](https://github.com/liquidcommerce/cloud-sdk/commit/ad9d4e866d7be1442677a4e1a7f3da1f0bd23c63))

# [1.6.0-beta.6](https://github.com/liquidcommerce/cloud-sdk/compare/v1.6.0-beta.5...v1.6.0-beta.6) (2024-11-26)

### Bug Fixes

- **interfaces:** implement retailer fulfillment shipping min ([188dacb](https://github.com/liquidcommerce/cloud-sdk/commit/188dacb83038358474a63717e141b967b0701a9c))

# [1.6.0-beta.5](https://github.com/liquidcommerce/cloud-sdk/compare/v1.6.0-beta.4...v1.6.0-beta.5) (2024-11-26)

### Bug Fixes

- **core,interfaces:** improve presale attribute ([26af1ad](https://github.com/liquidcommerce/cloud-sdk/commit/26af1adb6abc80d67c98c3ef4f6651c13fdb6922))

# [1.6.0-beta.4](https://github.com/liquidcommerce/cloud-sdk/compare/v1.6.0-beta.3...v1.6.0-beta.4) (2024-11-24)

### Bug Fixes

- **core,interfaces:** improve readability with enhanced formatting and import structure ([628c87b](https://github.com/liquidcommerce/cloud-sdk/commit/628c87b2ac840d3315049945ad4dfb6b5810d7f9))

# [1.6.0-beta.3](https://github.com/liquidcommerce/cloud-sdk/compare/v1.6.0-beta.2...v1.6.0-beta.3) (2024-11-24)

### Features

- **filters:** add presale filter and refactor engraving validation ([1be292f](https://github.com/liquidcommerce/cloud-sdk/commit/1be292f868222216d017cb323777492814c54244))

# [1.6.0-beta.2](https://github.com/liquidcommerce/cloud-sdk/compare/v1.6.0-beta.1...v1.6.0-beta.2) (2024-11-24)

### Features

- **cart:** add presale attribute to ICartItemAttributes and IProductPresale interface ([51e1e93](https://github.com/liquidcommerce/cloud-sdk/commit/51e1e93236099725b00173dafec4f48ee98f2206))

# [1.6.0-beta.1](https://github.com/liquidcommerce/cloud-sdk/compare/v1.5.0...v1.6.0-beta.1) (2024-11-22)

### Features

- **payment:** updated payment default method and corrected response type ([6c43004](https://github.com/liquidcommerce/cloud-sdk/commit/6c43004ea566350a6258c239b640d1a62a343732))

# [1.5.0](https://github.com/liquidcommerce/cloud-sdk/compare/v1.4.0...v1.5.0) (2024-11-15)

### Features

- **readme:** replace logo markdown with HTML for better styling ([8f910bd](https://github.com/liquidcommerce/cloud-sdk/commit/8f910bd8aae1f5090bbc0c8b7dbfc5c61d6889c8))

# [1.4.0-beta.3](https://github.com/liquidcommerce/cloud-sdk/compare/v1.4.0-beta.2...v1.4.0-beta.3) (2024-11-22)

### Features

- **payment:** updated payment default method and corrected response type ([6c43004](https://github.com/liquidcommerce/cloud-sdk/commit/6c43004ea566350a6258c239b640d1a62a343732))

# [1.4.0](https://github.com/liquidcommerce/cloud-sdk/compare/v1.3.0...v1.4.0) (2024-11-15)

### Bug Fixes

- **demo:** correct SDK script URL and environment setting for staging ([9e1e9d3](https://github.com/liquidcommerce/cloud-sdk/commit/9e1e9d3208e3cb1d1a958aea1ca1b038e7755a18))
- exported all types and created billing address interface ([740436e](https://github.com/liquidcommerce/cloud-sdk/commit/740436e98ec17d584380d6a6988314a5db702243))
- **interfaces:** add user management methods to LiquidCommerceClient ([6d815d3](https://github.com/liquidcommerce/cloud-sdk/commit/6d815d376fff3e328720040565e6df419c66726f))
- **payment:** correct confirmSession return type and improve error handling ([509ce11](https://github.com/liquidcommerce/cloud-sdk/commit/509ce110a4f7fddbccd88535277f8d38d60d9ffb))
- removed an extra div at address isDefault ([e1ecf99](https://github.com/liquidcommerce/cloud-sdk/commit/e1ecf99ff7964bb556abe3bc40959bbf913a993c))

### Features

- added engraving at cart list item ([5bbf167](https://github.com/liquidcommerce/cloud-sdk/commit/5bbf16769b4854eaf8e2bc8c95d81dffea25e94e))
- Added no data for addresses/payments text and is default checkbox for addresses ([70e2628](https://github.com/liquidcommerce/cloud-sdk/commit/70e26281ea3b41a519604703e86a44ed76c67dc6))
- added retailers for each product in cart and show event message when getting cart ([c12c730](https://github.com/liquidcommerce/cloud-sdk/commit/c12c7308517f4e6a177c59c0f0c9aa6ec9c8ed4e))
- **cart:** add docs cart to checkout interface ([355752a](https://github.com/liquidcommerce/cloud-sdk/commit/355752a8f7c92a193f9ba2deb8f10a2439688908))
- **cart:** correct retailer type in cart interface ([297811a](https://github.com/liquidcommerce/cloud-sdk/commit/297811a26c226a78ac7ffc398c3d32c29fd1f202))
- **catalog:** add support for tags filter and flavored whiskey category ([6921ba8](https://github.com/liquidcommerce/cloud-sdk/commit/6921ba8072757b732a4bb11edb151bc7542c7229))
- **checkout:** add detailed total amounts interfaces ([6b18212](https://github.com/liquidcommerce/cloud-sdk/commit/6b18212b9130feed4840cfdec60a22e79a0581b7))
- **checkout:** add referenceId to checkout interface ([e369ef6](https://github.com/liquidcommerce/cloud-sdk/commit/e369ef656ccefd06eadc4b4aed70e27b62f0b2fa))
- **checkout:** expand customer and billing interfaces, add deprecation notes ([598764f](https://github.com/liquidcommerce/cloud-sdk/commit/598764f9f9be75e7fcb1aad01ee8281ac55e6bd9))
- **checkout:** format phone numbers in validateAndNormalizePrepareParams ([f1e63ad](https://github.com/liquidcommerce/cloud-sdk/commit/f1e63ad46689e1d9e9825d34a421a41181820b6e))
- **checkout:** make fields optional in checkout interfaces ([5d4556b](https://github.com/liquidcommerce/cloud-sdk/commit/5d4556b8a18dec621521a726e23b7dde4b0c799c))
- **checkout:** make fields optional in checkout interfaces ([47c4773](https://github.com/liquidcommerce/cloud-sdk/commit/47c4773635785ba0eab7d9e1491bcfe99d1e85f3))
- **constants:** add JSDoc comments for DEFAULT_BASE_URLS in core.constant.ts ([2333f9d](https://github.com/liquidcommerce/cloud-sdk/commit/2333f9df5bb55223b1f4a10fd281fd73eced3749))
- **core:** enhance validation and normalization logic for location and catalog services ([6d25c08](https://github.com/liquidcommerce/cloud-sdk/commit/6d25c081cb29918981ee997d76469625e1248bf6))
- **core:** improve address validation and normalization for checkout flow ([8397a74](https://github.com/liquidcommerce/cloud-sdk/commit/8397a744b15683d2c0d7167b71b7d3b0daabca47))
- **interfaces:** add payment property to check out interface ([7cc8a58](https://github.com/liquidcommerce/cloud-sdk/commit/7cc8a5859c35d1c27baa0cb6bc336d5f258255de))
- **interfaces:** add shippingAddressTwo to check out interface ([fc033f3](https://github.com/liquidcommerce/cloud-sdk/commit/fc033f30c837a32a7aa87b963a185f709cfbc49a))
- **interfaces:** make checkout interface properties non-optional ([fd61ff2](https://github.com/liquidcommerce/cloud-sdk/commit/fd61ff2fce45810fb9f019a22319e6d459770be7))
- **interfaces:** remove unused catalog service interface and update catalog search and availability ([339ea8c](https://github.com/liquidcommerce/cloud-sdk/commit/339ea8c8d6e0eaae36e9326147bbb52490ef306e))
- **interfaces:** streamline checkout interfaces and improve typing consistency ([e62f54e](https://github.com/liquidcommerce/cloud-sdk/commit/e62f54ea152683a37691d548c5b405de3921b47d))
- **interfaces:** update checkout and catalog interfaces ([a91f238](https://github.com/liquidcommerce/cloud-sdk/commit/a91f23811964874d34cfd4e6533ee96783b9e750))
- **interfaces:** update ICheckoutCompleteResponse order property type ([614887d](https://github.com/liquidcommerce/cloud-sdk/commit/614887d2553746c449176d1a8e679def13279207))
- **payment:** add session confirmation and update AuthenticatedService handling ([0b6896b](https://github.com/liquidcommerce/cloud-sdk/commit/0b6896b75cc594dbbaf2fab9b3ab64fa0d563863))
- **README:** update SDK usage examples and add new sections for config and error handling ([faddb7c](https://github.com/liquidcommerce/cloud-sdk/commit/faddb7ce50a261ee54e71f5e4facd099b0b9a1d3))
- **user:** add fetch user by ID functionality and address update options ([8b5f6a8](https://github.com/liquidcommerce/cloud-sdk/commit/8b5f6a83a4b5f509a8c36681a47198a18749f99e))

# [1.4.0-beta.1](https://github.com/liquidcommerce/cloud-sdk/compare/v1.3.0...v1.4.0-beta.1) (2024-11-15)

### Bug Fixes

- **demo:** correct SDK script URL and environment setting for staging ([9e1e9d3](https://github.com/liquidcommerce/cloud-sdk/commit/9e1e9d3208e3cb1d1a958aea1ca1b038e7755a18))
- exported all types and created billing address interface ([740436e](https://github.com/liquidcommerce/cloud-sdk/commit/740436e98ec17d584380d6a6988314a5db702243))
- **interfaces:** add user management methods to LiquidCommerceClient ([6d815d3](https://github.com/liquidcommerce/cloud-sdk/commit/6d815d376fff3e328720040565e6df419c66726f))
- **payment:** correct confirmSession return type and improve error handling ([509ce11](https://github.com/liquidcommerce/cloud-sdk/commit/509ce110a4f7fddbccd88535277f8d38d60d9ffb))
- removed an extra div at address isDefault ([e1ecf99](https://github.com/liquidcommerce/cloud-sdk/commit/e1ecf99ff7964bb556abe3bc40959bbf913a993c))

### Features

- added engraving at cart list item ([5bbf167](https://github.com/liquidcommerce/cloud-sdk/commit/5bbf16769b4854eaf8e2bc8c95d81dffea25e94e))
- Added no data for addresses/payments text and is default checkbox for addresses ([70e2628](https://github.com/liquidcommerce/cloud-sdk/commit/70e26281ea3b41a519604703e86a44ed76c67dc6))
- added retailers for each product in cart and show event message when getting cart ([c12c730](https://github.com/liquidcommerce/cloud-sdk/commit/c12c7308517f4e6a177c59c0f0c9aa6ec9c8ed4e))
- **cart:** add docs cart to checkout interface ([355752a](https://github.com/liquidcommerce/cloud-sdk/commit/355752a8f7c92a193f9ba2deb8f10a2439688908))
- **cart:** correct retailer type in cart interface ([297811a](https://github.com/liquidcommerce/cloud-sdk/commit/297811a26c226a78ac7ffc398c3d32c29fd1f202))
- **catalog:** add support for tags filter and flavored whiskey category ([6921ba8](https://github.com/liquidcommerce/cloud-sdk/commit/6921ba8072757b732a4bb11edb151bc7542c7229))
- **checkout:** add detailed total amounts interfaces ([6b18212](https://github.com/liquidcommerce/cloud-sdk/commit/6b18212b9130feed4840cfdec60a22e79a0581b7))
- **checkout:** add referenceId to checkout interface ([e369ef6](https://github.com/liquidcommerce/cloud-sdk/commit/e369ef656ccefd06eadc4b4aed70e27b62f0b2fa))
- **checkout:** expand customer and billing interfaces, add deprecation notes ([598764f](https://github.com/liquidcommerce/cloud-sdk/commit/598764f9f9be75e7fcb1aad01ee8281ac55e6bd9))
- **checkout:** format phone numbers in validateAndNormalizePrepareParams ([f1e63ad](https://github.com/liquidcommerce/cloud-sdk/commit/f1e63ad46689e1d9e9825d34a421a41181820b6e))
- **checkout:** make fields optional in checkout interfaces ([5d4556b](https://github.com/liquidcommerce/cloud-sdk/commit/5d4556b8a18dec621521a726e23b7dde4b0c799c))
- **checkout:** make fields optional in checkout interfaces ([47c4773](https://github.com/liquidcommerce/cloud-sdk/commit/47c4773635785ba0eab7d9e1491bcfe99d1e85f3))
- **constants:** add JSDoc comments for DEFAULT_BASE_URLS in core.constant.ts ([2333f9d](https://github.com/liquidcommerce/cloud-sdk/commit/2333f9df5bb55223b1f4a10fd281fd73eced3749))
- **core:** enhance validation and normalization logic for location and catalog services ([6d25c08](https://github.com/liquidcommerce/cloud-sdk/commit/6d25c081cb29918981ee997d76469625e1248bf6))
- **core:** improve address validation and normalization for checkout flow ([8397a74](https://github.com/liquidcommerce/cloud-sdk/commit/8397a744b15683d2c0d7167b71b7d3b0daabca47))
- **interfaces:** add payment property to check out interface ([7cc8a58](https://github.com/liquidcommerce/cloud-sdk/commit/7cc8a5859c35d1c27baa0cb6bc336d5f258255de))
- **interfaces:** add shippingAddressTwo to check out interface ([fc033f3](https://github.com/liquidcommerce/cloud-sdk/commit/fc033f30c837a32a7aa87b963a185f709cfbc49a))
- **interfaces:** make checkout interface properties non-optional ([fd61ff2](https://github.com/liquidcommerce/cloud-sdk/commit/fd61ff2fce45810fb9f019a22319e6d459770be7))
- **interfaces:** remove unused catalog service interface and update catalog search and availability ([339ea8c](https://github.com/liquidcommerce/cloud-sdk/commit/339ea8c8d6e0eaae36e9326147bbb52490ef306e))
- **interfaces:** streamline checkout interfaces and improve typing consistency ([e62f54e](https://github.com/liquidcommerce/cloud-sdk/commit/e62f54ea152683a37691d548c5b405de3921b47d))
- **interfaces:** update checkout and catalog interfaces ([a91f238](https://github.com/liquidcommerce/cloud-sdk/commit/a91f23811964874d34cfd4e6533ee96783b9e750))
- **interfaces:** update ICheckoutCompleteResponse order property type ([614887d](https://github.com/liquidcommerce/cloud-sdk/commit/614887d2553746c449176d1a8e679def13279207))
- **payment:** add session confirmation and update AuthenticatedService handling ([0b6896b](https://github.com/liquidcommerce/cloud-sdk/commit/0b6896b75cc594dbbaf2fab9b3ab64fa0d563863))
- **README:** update SDK usage examples and add new sections for config and error handling ([faddb7c](https://github.com/liquidcommerce/cloud-sdk/commit/faddb7ce50a261ee54e71f5e4facd099b0b9a1d3))
- **user:** add fetch user by ID functionality and address update options ([8b5f6a8](https://github.com/liquidcommerce/cloud-sdk/commit/8b5f6a83a4b5f509a8c36681a47198a18749f99e))

# Changelog

# [1.3.0](https://github.com/liquidcommerce/cloud-sdk/compare/v1.2.0...v1.3.0) (2024-09-19)

### Features

- **payment:** add client secret validation and confirm setup intent in Stripe integration ([b00d90d](https://github.com/liquidcommerce/cloud-sdk/commit/b00d90d211c310911ceb1d3cd8251b884815b39e))
- **payment:** add collapse, unmount, and destroy methods for payment element ([bb3a51c](https://github.com/liquidcommerce/cloud-sdk/commit/bb3a51cc8534de8a4cb567ef3390765458dffd5f))
- **payments:** add user payment methods and demo UI enhancements ([e7d0130](https://github.com/liquidcommerce/cloud-sdk/commit/e7d0130928bc372989f43bda0e52f5f62e752576))
- **payments:** user payment method endpoints ([3ffc422](https://github.com/liquidcommerce/cloud-sdk/commit/3ffc42262d27232004402d6f40f1faad777500e0))
- **ui:** improve navbar and add mobile-friendly off-canvas menu ([68bc8d4](https://github.com/liquidcommerce/cloud-sdk/commit/68bc8d40fd793a7e415ae0783f70fb226866b7ff))
- **user:** add updatePayment method and params for user payment updates ([876b460](https://github.com/liquidcommerce/cloud-sdk/commit/876b46036a2a201516f944e7cd009d76f3e62509))

# [1.3.0-beta.29](https://github.com/liquidcommerce/cloud-sdk/compare/v1.3.0-beta.28...v1.3.0-beta.29) (2024-11-15)

### Features

- **README:** update SDK usage examples and add new sections for config and error handling ([faddb7c](https://github.com/liquidcommerce/cloud-sdk/commit/faddb7ce50a261ee54e71f5e4facd099b0b9a1d3))

# [1.3.0-beta.28](https://github.com/liquidcommerce/cloud-sdk/compare/v1.3.0-beta.27...v1.3.0-beta.28) (2024-11-15)

### Features

- **interfaces:** update checkout and catalog interfaces ([a91f238](https://github.com/liquidcommerce/cloud-sdk/commit/a91f23811964874d34cfd4e6533ee96783b9e750))

# [1.3.0-beta.27](https://github.com/liquidcommerce/cloud-sdk/compare/v1.3.0-beta.26...v1.3.0-beta.27) (2024-11-12)

### Features

- **constants:** add JSDoc comments for DEFAULT_BASE_URLS in core.constant.ts ([2333f9d](https://github.com/liquidcommerce/cloud-sdk/commit/2333f9df5bb55223b1f4a10fd281fd73eced3749))

# [1.2.0](https://github.com/liquidcommerce/cloud-sdk/compare/v1.1.1...v1.2.0) (2024-09-05)

### Features

- **demo:** add session-based payment initialization and improve cart id handling ([89c8048](https://github.com/liquidcommerce/cloud-sdk/commit/89c804808027a2e1f34bf69e2de99425f2cf696c))

## [1.1.1](https://github.com/liquidcommerce/cloud-sdk/compare/v1.1.0...v1.1.1) (2024-09-05)

### Bug Fixes

- **demo:** replace static data ([114b54d](https://github.com/liquidcommerce/cloud-sdk/commit/114b54d007e2d06a261df85273b738cc51f4fa45))

# [1.1.0](https://github.com/liquidcommerce/cloud-sdk/compare/v1.0.1...v1.1.0) (2024-09-03)

### Features

- **env:** update environment variable handling and streamline exports ([12ddb81](https://github.com/liquidcommerce/cloud-sdk/commit/12ddb81c6c6b56707d30bfa742ad65956ef443ad))

### Bug Fixes

- **ci:** remove changelog generation from deploy workflow ([0cda373](https://github.com/liquidcommerce/cloud-sdk/commit/0cda373358ed87815baa94289f31e397c14d2ca3))
- **deploy:** update version for semantic release ([6f01727](https://github.com/liquidcommerce/cloud-sdk/commit/6f017272ef496ebf110c567e6db3e40232cb52ac))
- **package:** update package name to @liquidcommerceteam/cloud-sdk ([b444aa7](https://github.com/liquidcommerce/cloud-sdk/commit/b444aa756105850ac863b447f5c09262f3b72d0b))

## [1.0.1](https://github.com/liquidcommerce/cloud-sdk/compare/v1.0.0...v1.0.1) (2024-09-01)

### Bug Fixes

- **enums, constants:** remove unused LOC and DEV environments ([7d1090d](https://github.com/liquidcommerce/cloud-sdk/commit/7d1090db18bc6f169094bc019c42b38899f6b20c))

# [1.0.0](https://github.com/liquidcommerce/cloud-sdk/compare/v1.0.0-beta.3...v1.0.0) (2024-09-01)

### Bug Fixes

- **enums, constants:** remove unused LOC and DEV environments ([7d1090d](https://github.com/liquidcommerce/cloud-sdk/commit/7d1090db18bc6f169094bc019c42b38899f6b20c))
