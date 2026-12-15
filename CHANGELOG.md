# Changelog

## [6.3.0](https://github.com/flowcore-io/flowcore-sdk/compare/v6.2.1...v6.3.0) (2026-12-15)


### Features

* support per-source read lag in pathway contracts ([#270](https://github.com/flowcore-io/flowcore-sdk/issues/270)) ([4921b3d](https://github.com/flowcore-io/flowcore-sdk/commit/4921b3d210b9862425969395b15407e45d204dff))

## [6.2.1](https://github.com/flowcore-io/flowcore-sdk/compare/v6.2.0...v6.2.1) (2026-12-14)


### Bug Fixes

* preserve and expose pathway display metadata ([#268](https://github.com/flowcore-io/flowcore-sdk/issues/268)) ([cc60c3d](https://github.com/flowcore-io/flowcore-sdk/commit/cc60c3d5ce7fee601a6312d738cb5f5a7f86f82a))

## [6.2.0](https://github.com/flowcore-io/flowcore-sdk/compare/v6.1.1...v6.2.0) (2026-11-05)


### Features

* support strict notification subprotocol authentication ([b25287a](https://github.com/flowcore-io/flowcore-sdk/commit/b25287aa417f6b4e84b19f8629a13bf8d2120892))
* support strict notification subprotocol authentication ([b72d589](https://github.com/flowcore-io/flowcore-sdk/commit/b72d589d8aa0c739aa1c59166f682f9b584d5783))


### Bug Fixes

* cancel notifier setup and resume reconnect attempts ([0df057f](https://github.com/flowcore-io/flowcore-sdk/commit/0df057f3b9ee8df79783cc4d053c0e8f64ef8dfa))
* stop reconnect after terminal notification errors ([4007cd6](https://github.com/flowcore-io/flowcore-sdk/commit/4007cd6cd08a84a61df7eaf8a2d6e8add4ec88b9))

## [6.1.1](https://github.com/flowcore-io/flowcore-sdk/compare/v6.1.0...v6.1.1) (2026-11-02)


### Bug Fixes

* **notifications:** omit websocket error event from logs ([83d820d](https://github.com/flowcore-io/flowcore-sdk/commit/83d820d9e1d6133773c99167538cbd92c3c81f0c))
* **websocket:** omit credentials from URL logs ([b29d005](https://github.com/flowcore-io/flowcore-sdk/commit/b29d0054266c3c102aacda259196a4bd2d019586))
* **websocket:** omit credentials from URL logs ([377c602](https://github.com/flowcore-io/flowcore-sdk/commit/377c6025183d565b5c29644b6c880e68c252ebb6))

## [6.1.0](https://github.com/flowcore-io/flowcore-sdk/compare/v6.0.0...v6.1.0) (2026-09-15)


### Features

* **data-pathways:** dispatch delivery pause and resume ([#259](https://github.com/flowcore-io/flowcore-sdk/issues/259)) ([ce2654e](https://github.com/flowcore-io/flowcore-sdk/commit/ce2654ec329ea782525faedea79aa7331d0a3c36))

## [6.0.0](https://github.com/flowcore-io/flowcore-sdk/compare/v5.0.0...v6.0.0) (2026-09-08)


### ⚠ BREAKING CHANGES

* ResetAdapterCommand, ResetAdapterInput, and ResetAdapterResponse are no longer exported.

### Features

* remove legacy Adapter reset command ([#257](https://github.com/flowcore-io/flowcore-sdk/issues/257)) ([e31992c](https://github.com/flowcore-io/flowcore-sdk/commit/e31992c7f41a5a44916aef5671876c66ede29351))

## [5.0.0](https://github.com/flowcore-io/flowcore-sdk/compare/v4.11.0...v5.0.0) (2026-09-03)


### ⚠ BREAKING CHANGES

* Scenario and LegacyScenario commands, contracts, and the legacy GraphQL command base are removed.

### Features

* remove Scenario SDK surface ([#255](https://github.com/flowcore-io/flowcore-sdk/issues/255)) ([676891d](https://github.com/flowcore-io/flowcore-sdk/commit/676891dded9369b502baabd13079cd1442b3e199))

## [4.11.0](https://github.com/flowcore-io/flowcore-sdk/compare/v4.10.0...v4.11.0) (2026-09-01)


### Features

* **compute:** workload persistent volumes and tenant-scoped wildcard DNS ([#253](https://github.com/flowcore-io/flowcore-sdk/issues/253)) ([9862d7f](https://github.com/flowcore-io/flowcore-sdk/commit/9862d7f6b2d17a8651c5b9ee5680a8fae1975dad))

## [4.10.0](https://github.com/flowcore-io/flowcore-sdk/compare/v4.9.0...v4.10.0) (2026-08-30)


### Features

* **compute:** expose tracked workload creation ([#251](https://github.com/flowcore-io/flowcore-sdk/issues/251)) ([2bba492](https://github.com/flowcore-io/flowcore-sdk/commit/2bba492fe86f8d8d7df029d5476984e3c543cc36))

## [4.9.0](https://github.com/flowcore-io/flowcore-sdk/compare/v4.8.0...v4.9.0) (2026-08-30)


### Features

* **compute:** environment variables and organization-secret bindings ([#250](https://github.com/flowcore-io/flowcore-sdk/issues/250)) ([2bdb7ab](https://github.com/flowcore-io/flowcore-sdk/commit/2bdb7ab540ceae4bf1f478b2db0e6c543e396b18))


### Bug Fixes

* **notifications:** stop sending the credential in the WebSocket URL ([#248](https://github.com/flowcore-io/flowcore-sdk/issues/248)) ([77cd5bb](https://github.com/flowcore-io/flowcore-sdk/commit/77cd5bb9e2d00a8a6987694bc9015f0701a5c640))

## [4.8.0](https://github.com/flowcore-io/flowcore-sdk/compare/v4.7.0...v4.8.0) (2026-08-29)


### Features

* **compute:** add workload revisions and deployment events list commands ([#246](https://github.com/flowcore-io/flowcore-sdk/issues/246)) ([9afca59](https://github.com/flowcore-io/flowcore-sdk/commit/9afca59057d38535d0ad6c9acde7fc3ab3c8a7d3))

## [4.7.0](https://github.com/flowcore-io/flowcore-sdk/compare/v4.6.0...v4.7.0) (2026-08-29)


### Features

* **compute:** add full compute-api command coverage ([#243](https://github.com/flowcore-io/flowcore-sdk/issues/243)) ([6fa6481](https://github.com/flowcore-io/flowcore-sdk/commit/6fa648147596a4c53cab6a390e569eb2cfcc2862))
* **compute:** stream workload logs over SSE as an RxJS observable ([#245](https://github.com/flowcore-io/flowcore-sdk/issues/245)) ([c59c399](https://github.com/flowcore-io/flowcore-sdk/commit/c59c39970ddbaadaf8ab6ead92353325fe1ccc57))

## [4.6.0](https://github.com/flowcore-io/flowcore-sdk/compare/v4.5.0...v4.6.0) (2026-07-24)


### Features

* **data-pathways:** add pagination and id filtering options to DataPathwayListCommand ([3c11a92](https://github.com/flowcore-io/flowcore-sdk/commit/3c11a92e2f20648e707154753a77b1cbcd592a4f))

## [4.5.0](https://github.com/flowcore-io/flowcore-sdk/compare/v4.4.1...v4.5.0) (2026-07-24)


### Features

* **data-core:** enhance DataCoreListCommand to support pagination and filtering options ([25bee74](https://github.com/flowcore-io/flowcore-sdk/commit/25bee7400be80722521d6e49966ef080dede474e))

## [4.4.1](https://github.com/flowcore-io/flowcore-sdk/compare/v4.4.0...v4.4.1) (2026-07-23)


### Bug Fixes

* **ci:** update npm version in build workflow to 11.x for compatibility with Node 20 ([9fb2a07](https://github.com/flowcore-io/flowcore-sdk/commit/9fb2a07f405c9e681d1bb41e61b6d76d5728ce8c))

## [4.4.0](https://github.com/flowcore-io/flowcore-sdk/compare/v4.3.0...v4.4.0) (2026-07-23)


### Features

* **tenant:** enhance TenantListCommand to support pagination and filtering ([ffc6a43](https://github.com/flowcore-io/flowcore-sdk/commit/ffc6a43599521b5c0217700fb02c81d6255daf86))

## [4.3.0](https://github.com/flowcore-io/flowcore-sdk/compare/v4.2.4...v4.3.0) (2026-07-05)


### Features

* **api-key:** allow apiKey mode on api-key management commands ([#238](https://github.com/flowcore-io/flowcore-sdk/issues/238)) ([e3b2de1](https://github.com/flowcore-io/flowcore-sdk/commit/e3b2de16da26856c012fb60dd3c26d2a1bad30e0))


### Bug Fixes

* **ci:** use OIDC id-token for npm publish ([#235](https://github.com/flowcore-io/flowcore-sdk/issues/235)) ([6c3f8d4](https://github.com/flowcore-io/flowcore-sdk/commit/6c3f8d410ab50668ba458d903b4cc728db25ece8))

## [4.2.4](https://github.com/flowcore-io/flowcore-sdk/compare/v4.2.3...v4.2.4) (2026-06-23)


### Bug Fixes

* **notification-client:** guard JSON parsing of notification frames ([#232](https://github.com/flowcore-io/flowcore-sdk/issues/232)) ([2b84c0e](https://github.com/flowcore-io/flowcore-sdk/commit/2b84c0eef7a3f9118cc8bb010edc20abbb0309d9))

## [4.2.3](https://github.com/flowcore-io/flowcore-sdk/compare/v4.2.2...v4.2.3) (2026-06-11)


### Bug Fixes

* run bun validation after main merges ([#228](https://github.com/flowcore-io/flowcore-sdk/issues/228)) ([35eab15](https://github.com/flowcore-io/flowcore-sdk/commit/35eab1560cc13b0976187489973169dbcaeeeab8))

## [4.2.2](https://github.com/flowcore-io/flowcore-sdk/compare/v4.2.1...v4.2.2) (2026-06-02)


### Bug Fixes

* demote websocket lifecycle logs ([33a57de](https://github.com/flowcore-io/flowcore-sdk/commit/33a57de4f233f8b93b3a4b6c94e8b93d24858b81))

## [4.2.1](https://github.com/flowcore-io/flowcore-sdk/compare/v4.2.0...v4.2.1) (2026-05-05)


### Bug Fixes

* yeah I did it ([20fb2d0](https://github.com/flowcore-io/flowcore-sdk/commit/20fb2d00185c9efa605b90db1bccea01d00ac5cf))

## [4.2.0](https://github.com/flowcore-io/flowcore-sdk/compare/v4.1.0...v4.2.0) (2026-05-04)


### Features

* **aws-marketplace:** add AWS Marketplace customer resolve and link delete commands ([24fa10d](https://github.com/flowcore-io/flowcore-sdk/commit/24fa10d837dd4212afeceb38e88d687409615990))
* **aws-marketplace:** add AWS Marketplace link creation command ([17c368a](https://github.com/flowcore-io/flowcore-sdk/commit/17c368abc022db3b39a0ba053bdfc62f79050075))
* **aws-marketplace:** add AWS Marketplace link fetch and list commands ([20b52d3](https://github.com/flowcore-io/flowcore-sdk/commit/20b52d3ef80094778778c1ce3bb962668e740e67))
* **aws-marketplace:** add AWS Marketplace schemas and types for customer, product, and link management ([4e0bf83](https://github.com/flowcore-io/flowcore-sdk/commit/4e0bf8327353a630372d55b28632ddfeb140386f))
* **aws-marketplace:** add AWS Marketplace types and commands tests ([bf6e2d5](https://github.com/flowcore-io/flowcore-sdk/commit/bf6e2d53cf6a977687348ffc6cedca1aae13d4d8))

## [4.1.0](https://github.com/flowcore-io/flowcore-sdk/compare/v4.0.0...v4.1.0) (2026-04-24)


### Features

* **data-pathways:** add optional sourceId to SendPumpPulseCommand ([#219](https://github.com/flowcore-io/flowcore-sdk/issues/219)) ([2eee75a](https://github.com/flowcore-io/flowcore-sdk/commit/2eee75a645a0124c7fbe131a108e2215290d0e88))

## [4.0.0](https://github.com/flowcore-io/flowcore-sdk/compare/v3.3.0...v4.0.0) (2026-04-23)


### ⚠ BREAKING CHANGES

* **data-pathways:** the metrics throughput shape renames endpoints[url].flowTypes → endpoints[url].sources keyed by sourceId. Consumers reading the pathway metrics endpoint or sending heartbeats must adopt the new shape. Data-pathways v3.0.0 only accepts the new shape.

### Features

* **data-pathways:** id-keyed pump-state commands + sources metrics shape ([#217](https://github.com/flowcore-io/flowcore-sdk/issues/217)) ([3111706](https://github.com/flowcore-io/flowcore-sdk/commit/31117068dd049840bfb3bf7c2d63d67b36474fb5))

## [3.3.0](https://github.com/flowcore-io/flowcore-sdk/compare/v3.2.0...v3.3.0) (2026-04-23)


### Features

* **data-pathways:** source id/name + delivery-log sourceId/eventType ([#215](https://github.com/flowcore-io/flowcore-sdk/issues/215)) ([7d44549](https://github.com/flowcore-io/flowcore-sdk/commit/7d445496148cfd1872b667f25d19f22321c1a2de))

## [3.2.0](https://github.com/flowcore-io/flowcore-sdk/compare/v3.1.0...v3.2.0) (2026-04-16)


### Features

* trigger tenant-store command release ([#213](https://github.com/flowcore-io/flowcore-sdk/issues/213)) ([67dcaa0](https://github.com/flowcore-io/flowcore-sdk/commit/67dcaa0a41f544f2961f57c14e827d023b413f6a))

## [3.1.0](https://github.com/flowcore-io/flowcore-sdk/compare/v3.0.1...v3.1.0) (2026-04-15)


### Features

* **iam:** add PolicyValidateCommand for POST /api/v1/policies/validate ([#209](https://github.com/flowcore-io/flowcore-sdk/issues/209)) ([e9062ba](https://github.com/flowcore-io/flowcore-sdk/commit/e9062ba02c36cb06c4592e2aeeb25eb8dc804d19))


### Bug Fixes

* **ci:** replace sergeysova/jq-action@v2 with inline jq ([#211](https://github.com/flowcore-io/flowcore-sdk/issues/211)) ([63ee739](https://github.com/flowcore-io/flowcore-sdk/commit/63ee739a501dd78a675035ba60ad79bf2e336474))

## [3.0.1](https://github.com/flowcore-io/flowcore-sdk/compare/v3.0.0...v3.0.1) (2026-04-14)


### Bug Fixes

* make RoleSchema archived field optional to match IAM API response ([499df87](https://github.com/flowcore-io/flowcore-sdk/commit/499df87745e11761f54534960dd86979bb66c518))

## [3.0.0](https://github.com/flowcore-io/flowcore-sdk/compare/v2.0.0...v3.0.0) (2026-04-14)


### ⚠ BREAKING CHANGES

* sync data-pathways SDK commands with control plane API ([#206](https://github.com/flowcore-io/flowcore-sdk/issues/206))

### Features

* sync data-pathways SDK commands with control plane API ([#206](https://github.com/flowcore-io/flowcore-sdk/issues/206)) ([8fc57c6](https://github.com/flowcore-io/flowcore-sdk/commit/8fc57c64a6f60dd7865bf1279be5fffdba9f4f9b))

## [2.0.0](https://github.com/flowcore-io/flowcore-sdk/compare/v1.79.0...v2.0.0) (2026-04-10)


### ⚠ BREAKING CHANGES

* align VirtualConfig with data-pathways v2 poll-based command queue ([#204](https://github.com/flowcore-io/flowcore-sdk/issues/204))

### Features

* align VirtualConfig with data-pathways v2 poll-based command queue ([#204](https://github.com/flowcore-io/flowcore-sdk/issues/204)) ([1b6470d](https://github.com/flowcore-io/flowcore-sdk/commit/1b6470dff1f4c8987997a93e8a5fad21067f61d0))

## [1.79.0](https://github.com/flowcore-io/flowcore-sdk/compare/v1.78.0...v1.79.0) (2026-03-30)


### Features

* support fc_ API keys in notification client without apiKeyId ([#202](https://github.com/flowcore-io/flowcore-sdk/issues/202)) ([e01b868](https://github.com/flowcore-io/flowcore-sdk/commit/e01b86892d1b22d4c4ab08e28fbf99e7da3f325c))

## [1.78.0](https://github.com/flowcore-io/flowcore-sdk/compare/v1.77.0...v1.78.0) (2026-03-26)


### Features

* add pump pulse and pump status commands for data pathways ([a7c26c8](https://github.com/flowcore-io/flowcore-sdk/commit/a7c26c85160967744adbed6512d99c5a624753be))


### Bug Fixes

* add explicit type annotations for JSR public API compliance ([528d2cd](https://github.com/flowcore-io/flowcore-sdk/commit/528d2cd923cd4b200a5c91346f4ac3aedddb37f1))
* format pump pulse/status command files ([5063949](https://github.com/flowcore-io/flowcore-sdk/commit/50639494e3dc5082b099736de27915ffc026d55e))
* remove unused deno-lint-ignore directive in pump-status.fetch ([6766c16](https://github.com/flowcore-io/flowcore-sdk/commit/6766c16ae0d5f0b9add4f8d664d7b432abc9a976))

## [1.77.0](https://github.com/flowcore-io/flowcore-sdk/compare/v1.76.0...v1.77.0) (2026-03-25)


### Features

* add virtual pathway support to data pathways SDK ([12b47bc](https://github.com/flowcore-io/flowcore-sdk/commit/12b47bc109b87d8669bb1c1b9baefec533875c1e))

## [1.76.0](https://github.com/flowcore-io/flowcore-sdk/compare/v1.75.0...v1.76.0) (2026-03-24)


### Features

* rename delivery-error to delivery-log with success tracking ([bbf2879](https://github.com/flowcore-io/flowcore-sdk/commit/bbf2879d9bef5cbbedd2485bce652905e6b1f4b9))

## [1.75.0](https://github.com/flowcore-io/flowcore-sdk/compare/v1.74.0...v1.75.0) (2026-03-23)


### Features

* add healthy flag and totals to throughput metrics schema ([88b214e](https://github.com/flowcore-io/flowcore-sdk/commit/88b214eb3df9e24deffe162a44467cd8cff38554))

## [1.74.0](https://github.com/flowcore-io/flowcore-sdk/compare/v1.73.0...v1.74.0) (2026-03-23)


### Features

* add DataPathwayMetricsFetchCommand and throughput metrics support ([feaeedd](https://github.com/flowcore-io/flowcore-sdk/commit/feaeedd6301bec394cc0fe11e7bc90f832fee14d))

## [1.73.0](https://github.com/flowcore-io/flowcore-sdk/compare/v1.72.0...v1.73.0) (2026-03-23)


### Features

* add DataPathwayDeliveryErrorListCommand for querying delivery errors ([e934336](https://github.com/flowcore-io/flowcore-sdk/commit/e934336d9cff3e2561a268dd8842af638ae3e27d))

## [1.72.0](https://github.com/flowcore-io/flowcore-sdk/compare/v1.71.0...v1.72.0) (2026-03-23)


### Features

* add sort param to data-pathways list commands ([13a5c36](https://github.com/flowcore-io/flowcore-sdk/commit/13a5c36093f784106e2d0bfb27f311843aec0d83))

## [1.71.0](https://github.com/flowcore-io/flowcore-sdk/compare/v1.70.0...v1.71.0) (2026-03-18)


### Features

* add data-pathways delete and health check commands ([#192](https://github.com/flowcore-io/flowcore-sdk/issues/192)) ([380a9bb](https://github.com/flowcore-io/flowcore-sdk/commit/380a9bbe0aeba178b470527eed3f01489617378c))


### Bug Fixes

* **ci:** exclude release-please manifest from deno fmt ([c74ff4c](https://github.com/flowcore-io/flowcore-sdk/commit/c74ff4c71d4a605eb856e1c0a1efb6e95f9a674e))
* **ci:** move release-please config out of .github/workflows ([b8fb1eb](https://github.com/flowcore-io/flowcore-sdk/commit/b8fb1ebebf3fbb1690775e400c8ba90a8783e3b2))

## [1.70.0](https://github.com/flowcore-io/flowcore-sdk/compare/v1.69.1...v1.70.0) (2026-03-17)


### Features

* typed PathwayConfig and PumpConfig schemas for data-pathways ([8996804](https://github.com/flowcore-io/flowcore-sdk/commit/8996804a46aeffe1a588aeba0eeab2517e00ef13))

## [1.69.1](https://github.com/flowcore-io/flowcore-sdk/compare/v1.69.0...v1.69.1) (2026-03-17)


### Bug Fixes

* apply deno fmt to documentation files ([2c69a9c](https://github.com/flowcore-io/flowcore-sdk/commit/2c69a9c30ac9e9dc3ef45b7f4c31914eb7b0ae11))

## [1.69.0](https://github.com/flowcore-io/flowcore-sdk/compare/v1.68.0...v1.69.0) (2026-03-17)


### Features

* add Data Pathways SDK commands ([cd6633c](https://github.com/flowcore-io/flowcore-sdk/commit/cd6633c8afc92572039470d7ed7ee07f65d508f2))
* add Data Pathways SDK commands ([e0e4f70](https://github.com/flowcore-io/flowcore-sdk/commit/e0e4f70ea181c727741342397c1a25ae28964de9))


### Bug Fixes

* add explicit getMethod() override to POST commands ([aa0127e](https://github.com/flowcore-io/flowcore-sdk/commit/aa0127e0a7dd8a864ba45bce85d2e266eabdbb16))
* add explicit TypeBox type annotations for JSR no-slow-types lint ([a0182a9](https://github.com/flowcore-io/flowcore-sdk/commit/a0182a917f7dd5ac50d3fcbdb9e36972fe347d8e))
* apply deno fmt formatting ([b0780ba](https://github.com/flowcore-io/flowcore-sdk/commit/b0780baaf49eb704d6f7568d5d6670980e227cc3))

## [1.68.0](https://github.com/flowcore-io/flowcore-sdk/compare/v1.67.0...v1.68.0) (2026-03-04)


### Features

* add TenantInstanceFetchCommand and fix dedicated URL resolution ([c9cb49b](https://github.com/flowcore-io/flowcore-sdk/commit/c9cb49b970198c5465771d8dbe895b0c40fcfa57))
* add TenantInstanceFetchCommand and fix dedicated URL resolution ([f87338c](https://github.com/flowcore-io/flowcore-sdk/commit/f87338cd05b6bc97169655c495fca16bc9019338))


### Bug Fixes

* formatting - reorder imports for deno fmt ([b42610b](https://github.com/flowcore-io/flowcore-sdk/commit/b42610b93365e7207eba3a136f4bf6467cd6ba32))
* lint errors - add explicit type annotation and fix import type ([7ba55c2](https://github.com/flowcore-io/flowcore-sdk/commit/7ba55c2427b7daac93e42e53cb98f3f40ca27812))

## [1.67.0](https://github.com/flowcore-io/flowcore-sdk/compare/v1.66.0...v1.67.0) (2026-01-27)


### Features

* add UserInviteToTenantCommand to invite existing users to a tenant ([1d013a1](https://github.com/flowcore-io/flowcore-sdk/commit/1d013a1b2c35d3aeb46d709dd99961ff83076191))
* add UserInviteToTenantCommand to invite existing users to a tenant ([4220e32](https://github.com/flowcore-io/flowcore-sdk/commit/4220e32d78dc4b1e730e7fbcbee37c3a2f3f6e1e))


### Bug Fixes

* remove duplicate command ([000a93d](https://github.com/flowcore-io/flowcore-sdk/commit/000a93df9fe2e53ef7ecf061c1fb5eaca81cb3d9))

## [1.66.0](https://github.com/flowcore-io/flowcore-sdk/compare/v1.65.0...v1.66.0) (2026-01-19)


### Features

* add UserDeleteCommand and corresponding tests for user deletion functionality ([85fc50e](https://github.com/flowcore-io/flowcore-sdk/commit/85fc50ed90d5df49267ae0b25ab171bcae5117b3))
* add UserDeleteCommand to handle deletion of the authenticated user ([a674ef8](https://github.com/flowcore-io/flowcore-sdk/commit/a674ef8a59bec94917dd8aefc6f31431afa9ffb2))
* add UserDeleteCommand to handle deletion of the authenticated user ([96c931b](https://github.com/flowcore-io/flowcore-sdk/commit/96c931b3ff0d16be6b157f0f09f9fb5fffb7d6ab))


### Bug Fixes

* remove trailing slash from user deletion API endpoint and update corresponding test ([b1c1ea4](https://github.com/flowcore-io/flowcore-sdk/commit/b1c1ea467218ab97d2b4c6263ebe14eabe0eb94f))
* update UserDeleteInput type description to clarify it represents the input for deleting the current authenticated user ([2f092dd](https://github.com/flowcore-io/flowcore-sdk/commit/2f092ddb96ea7cdbf88b4862453dbb0508e381c6))
* update UserDeleteOutput type description to clarify it represents the output for deleting the authenticated user ([4c5ac23](https://github.com/flowcore-io/flowcore-sdk/commit/4c5ac23d29b178cbce56e75e60ca728db8a42598))

## [1.65.0](https://github.com/flowcore-io/flowcore-sdk/compare/v1.64.3...v1.65.0) (2026-01-09)


### Features

* update UserInitializeInKeycloakCommand to use new response stru… ([361d377](https://github.com/flowcore-io/flowcore-sdk/commit/361d37741c34ea2207ca9c9dc4431fb389df8ce6))
* update UserInitializeInKeycloakCommand to use new response structure and API endpoint ([0aa16a4](https://github.com/flowcore-io/flowcore-sdk/commit/0aa16a498c8ed20db881e1d227d5681410a9dfef))

## [1.64.3](https://github.com/flowcore-io/flowcore-sdk/compare/v1.64.2...v1.64.3) (2025-12-19)


### Bug Fixes

* include user ID in Keycloak initialization query ([c6c3f11](https://github.com/flowcore-io/flowcore-sdk/commit/c6c3f1181068a3c1fbd8164e890c3d00df1f5d4c))
* include user ID in Keycloak initialization query ([6e11cdf](https://github.com/flowcore-io/flowcore-sdk/commit/6e11cdfa2784f4cac0a32b6ea7ce5c265d733747))
* update user initialization to include user ID in response structure ([4bbb1ad](https://github.com/flowcore-io/flowcore-sdk/commit/4bbb1ad1c4e61969db0c3cef43da15215c658411))

## [1.64.2](https://github.com/flowcore-io/flowcore-sdk/compare/v1.64.1...v1.64.2) (2025-12-18)


### Bug Fixes

* supporting blacksmith ([5d6984a](https://github.com/flowcore-io/flowcore-sdk/commit/5d6984a7401199697b8fc3d7a468d2ec91803d1b))

## [1.64.1](https://github.com/flowcore-io/flowcore-sdk/compare/v1.64.0...v1.64.1) (2025-12-18)


### Bug Fixes

* adjusted the build pipeline ([13f567b](https://github.com/flowcore-io/flowcore-sdk/commit/13f567b423fbf14c57ce5c7ab19b1bf4e2a7846e))

## [1.64.0](https://github.com/flowcore-io/flowcore-sdk/compare/v1.63.0...v1.64.0) (2025-12-18)


### Features

* add user initialization command for Keycloak with corresponding tests ([f265bf4](https://github.com/flowcore-io/flowcore-sdk/commit/f265bf464e17bb9a7747235672bf42f33992092c))
* add user initialization command for Keycloak with corresponding… ([c3809f2](https://github.com/flowcore-io/flowcore-sdk/commit/c3809f2eb1872ade87ab8fea1562aeac9606af41))

## [1.63.0](https://github.com/flowcore-io/flowcore-sdk/compare/v1.62.0...v1.63.0) (2025-12-08)


### Features

* add tenant preview command and schema for public tenant previews ([0dd4c3d](https://github.com/flowcore-io/flowcore-sdk/commit/0dd4c3d2ba8a8c7d1945e5ebb4bf66d0b6f6f89a))
* add tenant preview command and schema for public tenant previews ([af4af60](https://github.com/flowcore-io/flowcore-sdk/commit/af4af60f31a11ae38eb32c3cc49138c8cdf96d09))


### Bug Fixes

* specify type for TenantPreviewSchema in tenant contract ([416e7b9](https://github.com/flowcore-io/flowcore-sdk/commit/416e7b93430888c1f150f636be531b7f1436bcb2))

## [1.62.0](https://github.com/flowcore-io/flowcore-sdk/compare/v1.61.0...v1.62.0) (2025-12-05)


### Features

* add tenant creation command to manage tenant lifecycle ([0da5d80](https://github.com/flowcore-io/flowcore-sdk/commit/0da5d80c2da949c7cf8dcc703deb99496ad17d97))
* add tenant creation command to manage tenant lifecycle ([05d3972](https://github.com/flowcore-io/flowcore-sdk/commit/05d3972a160e74d95baafd4e8c7016c46604039e))

## [1.61.0](https://github.com/flowcore-io/flowcore-sdk/compare/v1.60.2...v1.61.0) (2025-12-05)


### Features

* add tenant update command to manage tenant details ([2520980](https://github.com/flowcore-io/flowcore-sdk/commit/2520980ddbe82da0fb5ad367270795911b46d684))
* add tenant update command to manage tenant details ([e4b358a](https://github.com/flowcore-io/flowcore-sdk/commit/e4b358add6a7c7321024c4dcc1d469fc5e2aa6d8))

## [1.60.2](https://github.com/flowcore-io/flowcore-sdk/compare/v1.60.1...v1.60.2) (2025-12-03)


### Bug Fixes

* add lastDeployed field to legacy scenario test data ([1c2eb50](https://github.com/flowcore-io/flowcore-sdk/commit/1c2eb508862c151478e0b2a8bfe60410d46fda7f))
* reorder import of TObject in legacy-scenario.ts ([329ca6a](https://github.com/flowcore-io/flowcore-sdk/commit/329ca6ac2109203fab1056a723cf78a241c17508))
* update lastDeployed type in LegacyScenarioListItemSchema to allow null values ([bb13e49](https://github.com/flowcore-io/flowcore-sdk/commit/bb13e494da2fc99f57241c54b5fe7ec260346176))

## [1.60.1](https://github.com/flowcore-io/flowcore-sdk/compare/v1.60.0...v1.60.1) (2025-12-03)


### Bug Fixes

* adapter state kubernetes output type ([d079a56](https://github.com/flowcore-io/flowcore-sdk/commit/d079a56cdc426b5d1e1eb4dc85d10a3464e29b74))
* deno fmt ([589c6e4](https://github.com/flowcore-io/flowcore-sdk/commit/589c6e440471c02c89a5bb7201596fae75eeaea5))
* update kubernetes status in LegacyScenarioAdapterState from RUNNING to READY ([3e9e773](https://github.com/flowcore-io/flowcore-sdk/commit/3e9e7735f4ff942d3cee25caae4e002f6e4b576b))

## [1.60.0](https://github.com/flowcore-io/flowcore-sdk/compare/v1.59.0...v1.60.0) (2025-12-02)


### Features

* add @std/testing dependency and update import path in legacy scenario tests ([5991e5d](https://github.com/flowcore-io/flowcore-sdk/commit/5991e5d36a2a73bad8de54c26d955d3537e72ed2))
* add legacy scenario commands and types for GraphQL integration ([c03e021](https://github.com/flowcore-io/flowcore-sdk/commit/c03e021baf08cdbb948046d01850341658878ddc))
* add legacy scenario commands and types for GraphQL integration ([eae8304](https://github.com/flowcore-io/flowcore-sdk/commit/eae8304ffaf42db4eb50a9fdc4c6e9b64d5c47e5))


### Bug Fixes

* correct typo in LegacyScenarioDeploymentState and add reminder to update type ([7db0f4b](https://github.com/flowcore-io/flowcore-sdk/commit/7db0f4b6025f6f1f7c5e88a25e3a920209069b96))
* deno fmt ([ca8fed8](https://github.com/flowcore-io/flowcore-sdk/commit/ca8fed80f01383963dd17874585abd92ac1845ff))

## [1.59.0](https://github.com/flowcore-io/flowcore-sdk/compare/v1.58.2...v1.59.0) (2025-07-24)


### Features

* support new api key format ([214e27e](https://github.com/flowcore-io/flowcore-sdk/commit/214e27e3186d17162288ba73dbbf5daebebead5e))
* support new api key format ([a94f0de](https://github.com/flowcore-io/flowcore-sdk/commit/a94f0de8069d23997dd07d2702bb24b54bbb5cce))


### Bug Fixes

* add comments ([c324b71](https://github.com/flowcore-io/flowcore-sdk/commit/c324b71eece4bfeb7cd12686d7643d6af057cd28))

## [1.58.2](https://github.com/flowcore-io/flowcore-sdk/compare/v1.58.1...v1.58.2) (2025-07-21)


### Bug Fixes

* add domain to tenant list item ([2be8759](https://github.com/flowcore-io/flowcore-sdk/commit/2be8759454428fa8646935ae3c0b07c3e7c63e37))

## [1.58.1](https://github.com/flowcore-io/flowcore-sdk/compare/v1.58.0...v1.58.1) (2025-07-21)


### Bug Fixes

* add sensitiveDataEnabled to tenant list item ([ad8b591](https://github.com/flowcore-io/flowcore-sdk/commit/ad8b5912f96e05c5acf08459bc44653fb9588a43))

## [1.58.0](https://github.com/flowcore-io/flowcore-sdk/compare/v1.57.0...v1.58.0) (2025-07-21)


### Features

* user list command with managed roles ([51b12aa](https://github.com/flowcore-io/flowcore-sdk/commit/51b12aa9fe4075f3a6a97263b4c90c0f535b7d41))
* user list command with managed roles ([f7ab54f](https://github.com/flowcore-io/flowcore-sdk/commit/f7ab54f473a880ef5f7f1885ce3b7d4ce6eb0628))


### Bug Fixes

* add expicit type ([9d4e72c](https://github.com/flowcore-io/flowcore-sdk/commit/9d4e72c97831396965184f8c95af4c68a5bc432a))
* should not export ([e77df28](https://github.com/flowcore-io/flowcore-sdk/commit/e77df2843a9b7a7afb69910a24e3bdeac1103f71))

## [1.57.0](https://github.com/flowcore-io/flowcore-sdk/compare/v1.56.0...v1.57.0) (2025-07-21)


### Features

* add remove user from tenant commands ([2229218](https://github.com/flowcore-io/flowcore-sdk/commit/2229218188b7738fd3fabe99f0f3d8dfbf97bc81))
* add remove user from tenant commands ([31808b2](https://github.com/flowcore-io/flowcore-sdk/commit/31808b210cf1fdc31ab3cdb43d9d1ea522431647))


### Bug Fixes

* Update src/commands/tenant/tenant.user-remove.ts ([525f6ae](https://github.com/flowcore-io/flowcore-sdk/commit/525f6ae1872e6ce525bc10fee30738e34cb0cee6))

## [1.56.0](https://github.com/flowcore-io/flowcore-sdk/compare/v1.55.2...v1.56.0) (2025-07-17)


### Features

* add tenant user list ([da21f0e](https://github.com/flowcore-io/flowcore-sdk/commit/da21f0efcfe4c40cbc2013e9d5e5b5bd45119087))

## [1.55.2](https://github.com/flowcore-io/flowcore-sdk/compare/v1.55.1...v1.55.2) (2025-07-17)


### Bug Fixes

* tenant list back to rest ([bbddaf1](https://github.com/flowcore-io/flowcore-sdk/commit/bbddaf145d891f270f12e0835040a9df940e276b))

## [1.55.1](https://github.com/flowcore-io/flowcore-sdk/compare/v1.55.0...v1.55.1) (2025-07-17)


### Bug Fixes

* revert to tenant list graphql ([3245bb9](https://github.com/flowcore-io/flowcore-sdk/commit/3245bb93d198801ad16f09e2fc9115513534777b))

## [1.55.0](https://github.com/flowcore-io/flowcore-sdk/compare/v1.54.0...v1.55.0) (2025-07-17)


### Features

* use new rest api for tenant list ([cfbc108](https://github.com/flowcore-io/flowcore-sdk/commit/cfbc108223b8b0ed0203e7fa8b8006556e154423))


### Bug Fixes

* change tenant list response ([2b612db](https://github.com/flowcore-io/flowcore-sdk/commit/2b612dbdb1c23793901af01db4b56a8a8acea097))

## [1.54.0](https://github.com/flowcore-io/flowcore-sdk/compare/v1.53.0...v1.54.0) (2025-07-09)


### Features

* use new rest api for api keys ([bdccaf2](https://github.com/flowcore-io/flowcore-sdk/commit/bdccaf2e9622a1a22df77f49ea819dabb0fd555a))
* use new rest api for api keys ([bc7db6b](https://github.com/flowcore-io/flowcore-sdk/commit/bc7db6bb05f75d1960f139f6bce52b90600b2109))


### Bug Fixes

* fix create apikey response ([9438f5d](https://github.com/flowcore-io/flowcore-sdk/commit/9438f5d0838bde01dada8a8a67ed78993375d70f))

## [1.53.0](https://github.com/flowcore-io/flowcore-sdk/compare/v1.52.0...v1.53.0) (2025-07-04)


### Features

* change tenant variable and secret commands to use new rest api ([10a89aa](https://github.com/flowcore-io/flowcore-sdk/commit/10a89aac505ff2be4771586385cc86dc161c4c72))
* change tenant variable and secret commands to use new rest api ([93eef31](https://github.com/flowcore-io/flowcore-sdk/commit/93eef31d217b5dc367c5c18d04e1b68218876488))


### Bug Fixes

* typo ([7876235](https://github.com/flowcore-io/flowcore-sdk/commit/78762351af7dd4c8a9394270c5bdda8127d003b2))

## [1.52.0](https://github.com/flowcore-io/flowcore-sdk/compare/v1.51.0...v1.52.0) (2025-06-23)


### Features

* add period to make release please happen ([a566202](https://github.com/flowcore-io/flowcore-sdk/commit/a56620263c67b1d7b0e943416310d59fb59fbb49))
* add period to make release please happen ([44ca4bc](https://github.com/flowcore-io/flowcore-sdk/commit/44ca4bc9203462c3139caf5f0abe4dbe9a23b917))

## [1.51.0](https://github.com/flowcore-io/flowcore-sdk/compare/v1.50.0...v1.51.0) (2025-06-23)


### Features

* **commands:** add IAM-related exports to index.ts for permissions, … ([022b85b](https://github.com/flowcore-io/flowcore-sdk/commit/022b85b7d2c7e0171e0315977b0dad03d439a52e))
* **commands:** add IAM-related exports to index.ts for permissions, policies, role associations, and validation ([f55a116](https://github.com/flowcore-io/flowcore-sdk/commit/f55a1164e35dc18f8c068b1fad633f493ac64c47))

## [1.50.0](https://github.com/flowcore-io/flowcore-sdk/compare/v1.49.0...v1.50.0) (2025-06-19)


### Features

* **adapter:** :sparkles: add reset adapter command and documentation ([c234e86](https://github.com/flowcore-io/flowcore-sdk/commit/c234e8672dee6d1b3ae1844d4de43f53ca92f172))
* **iam:** add role association commands for API key and user roles, reorganize file structure ([288bbef](https://github.com/flowcore-io/flowcore-sdk/commit/288bbef534eaacb171d18c8ff1c119911f983f68))
* **iam:** add tests for ApiKeyRoleAssociation commands including create, list, and delete functionalities ([76597e4](https://github.com/flowcore-io/flowcore-sdk/commit/76597e45d3ed39bcb924e4ef7cf860d5a77114ce))
* **iam:** add tests for UserRoleAssociation commands and refactor ApiKeyRoleAssociation tests ([547a29b](https://github.com/flowcore-io/flowcore-sdk/commit/547a29bd66fc5bd57b5a0fc3202a9d45a2b9162b))
* **iam:** add various IAM commands for auditing, health checks, permissions, policies, and role associations ([78fbe53](https://github.com/flowcore-io/flowcore-sdk/commit/78fbe53ee3a664d21da6f31df40ed7d8562d792f))
* **tests:** add 'archived' property to role and user role associations in tests ([5531a02](https://github.com/flowcore-io/flowcore-sdk/commit/5531a0239524bce8a5b14f206e70065274be04cf))
* **tests:** add comprehensive tests for IAM audit, permissions, and policy commands ([f3891f9](https://github.com/flowcore-io/flowcore-sdk/commit/f3891f95ffca8c0c9d3674565360d05efec79432))
* **tests:** add getAllMocks method to FetchMockBuilder and streamline test setup in IAM command tests ([1ee15e3](https://github.com/flowcore-io/flowcore-sdk/commit/1ee15e38bc2c84e3dae65b043a03bd54207ae0dd))


### Bug Fixes

* added missing slash on rest request ([5dec0a8](https://github.com/flowcore-io/flowcore-sdk/commit/5dec0a8ec01e47ef002d142b59b77f0100440cb5))
* **build:** :art: update build configuration with type checking and compiler options ([adb3a11](https://github.com/flowcore-io/flowcore-sdk/commit/adb3a118dbc1a0f375f9ad2b50abd32b23e6d67b))
* **iam:** enhance flowcoreManaged boolean conversion for role policies to ensure type safety ([ffcfde3](https://github.com/flowcore-io/flowcore-sdk/commit/ffcfde300f11ec9170651bc79c434f5fd42b52bf))
* **iam:** remove variable 'secret' from input in transformer classes ([0cda4f4](https://github.com/flowcore-io/flowcore-sdk/commit/0cda4f4c5bff04ca36c19302537a748d3c9df9aa))
* **iam:** throw error instead of returning empty array in parseKeyPoliciesResponse ([ba55989](https://github.com/flowcore-io/flowcore-sdk/commit/ba559899fd593f1f232c99e294a9112edccf9a3d))

## [1.49.0](https://github.com/flowcore-io/flowcore-sdk/compare/v1.48.0...v1.49.0) (2025-05-14)


### Features

* **scenario:** :tada: enhance scenario fetch command to support fetching by tenantId and name ([c31bfb8](https://github.com/flowcore-io/flowcore-sdk/commit/c31bfb87fe99b1944886c0436ea94cadffbd2571))


### Bug Fixes

* **scenario:** :art: clean up whitespace in scenario fetch and test files ([f8248d6](https://github.com/flowcore-io/flowcore-sdk/commit/f8248d6f9ba91544f0b7088a254153456084c4e4))

## [1.48.0](https://github.com/flowcore-io/flowcore-sdk/compare/v1.47.1...v1.48.0) (2025-05-14)


### Features

* **scenario:** :tada: add create and list scenario commands with schema ([3b6433e](https://github.com/flowcore-io/flowcore-sdk/commit/3b6433ebb7b85caffc8eae8d99d60a4adc1b96a1))
* **scenario:** :tada: add delete and update scenario commands with schemas ([452a88c](https://github.com/flowcore-io/flowcore-sdk/commit/452a88c96cb71069580bbee23dd1f472b69a6439))
* **scenario:** :tada: add fetch scenario command with input and output interfaces ([84a2bba](https://github.com/flowcore-io/flowcore-sdk/commit/84a2bba15dc2ee446c003e2454db928d452afbc5))
* **scenario:** :tada: add scenario commands for create, fetch, list, and update ([034d1dd](https://github.com/flowcore-io/flowcore-sdk/commit/034d1ddd6e04f5071b76e932120c7ba24f3c00ba))

## [1.47.1](https://github.com/flowcore-io/flowcore-sdk/compare/v1.47.0...v1.47.1) (2025-05-07)


### Bug Fixes

* **deno.lock:** :sparkles: update Deno version to 5 and add latest sdk-oidc-client ([e9e97d4](https://github.com/flowcore-io/flowcore-sdk/commit/e9e97d43d8520ea5f4168613df15daade6bc2d0b))
* **event-type:** :art: improve formatting of minimum last event limit calculation ([f1d95fa](https://github.com/flowcore-io/flowcore-sdk/commit/f1d95fa77d4a7624121f6ace79902f7246d99993))
* **event-type:** :bug: adjust minimum last event limit calculation ([5b46856](https://github.com/flowcore-io/flowcore-sdk/commit/5b46856b6f7ae5104f219ee95bd5c0f97a17e6ec))

## [1.47.0](https://github.com/flowcore-io/flowcore-sdk/compare/v1.46.1...v1.47.0) (2025-05-07)


### Features

* **event-type:** :sparkles: implement pagination for event list retrieval ([21f9800](https://github.com/flowcore-io/flowcore-sdk/commit/21f9800cc4b3c6202496932bab110f1c20c31394))


### Bug Fixes

* **event-type:** :art: improve formatting and type imports in event-type.info.ts ([665a28f](https://github.com/flowcore-io/flowcore-sdk/commit/665a28f0bc1181cdeb0204e63145ae9219dd41ea))

## [1.46.1](https://github.com/flowcore-io/flowcore-sdk/compare/v1.46.0...v1.46.1) (2025-05-07)


### Bug Fixes

* **ingestion:** :art: remove unused Buffer import from ingest.event.ts ([be523af](https://github.com/flowcore-io/flowcore-sdk/commit/be523aff5613f6a209403ae14f29998a9e418075))
* **ingestion:** :bug: encode metadata as base64 in ingestion commands and tests ([4e1937e](https://github.com/flowcore-io/flowcore-sdk/commit/4e1937e414f6c424d4cf65aae1b1b54f76522992))

## [1.46.0](https://github.com/flowcore-io/flowcore-sdk/compare/v1.45.0...v1.46.0) (2025-05-07)


### Features

* **ingestion:** :sparkles: add flowcoreManaged option to ingestion commands ([20c957e](https://github.com/flowcore-io/flowcore-sdk/commit/20c957e0d3e39054d82992e926d1173194551e84))

## [1.45.0](https://github.com/flowcore-io/flowcore-sdk/compare/v1.44.1...v1.45.0) (2025-05-07)


### Features

* **ingestion:** :sparkles: enhance ingestion commands with client auth options and tests ([5e084a6](https://github.com/flowcore-io/flowcore-sdk/commit/5e084a69628292042b756b30fa3c0696af60dd63))


### Bug Fixes

* **ingestion:** :art: correct formatting issues in ingestion commands and tests ([7f67b75](https://github.com/flowcore-io/flowcore-sdk/commit/7f67b75784395278025bb245bb3dccb19be419d0))

## [1.44.1](https://github.com/flowcore-io/flowcore-sdk/compare/v1.44.0...v1.44.1) (2025-05-07)


### Bug Fixes

* **ingestion:** :art: refactor ingest commands for improved readability ([753109f](https://github.com/flowcore-io/flowcore-sdk/commit/753109f88fc3e1d9233669f80e371a5c4a60e445))
* **ingestion:** :art: update generics to use unknown type for ingest commands ([182b8c7](https://github.com/flowcore-io/flowcore-sdk/commit/182b8c7a6770382a4c3250d5502def151257dcb4))

## [1.44.0](https://github.com/flowcore-io/flowcore-sdk/compare/v1.43.0...v1.44.0) (2025-05-06)


### Features

* **ingestion:** :sparkles: add batch and event ingestion commands ([5252440](https://github.com/flowcore-io/flowcore-sdk/commit/52524404e3a5908d3d0a441ababe93897fac564b))


### Bug Fixes

* **ingestion:** :art: add missing comma in authorization header ([1fd0bd7](https://github.com/flowcore-io/flowcore-sdk/commit/1fd0bd7f824005a7d90f70fe96d33542a028a54d))
* **README:** :memo: add event ingestion operations and examples ([2c740ea](https://github.com/flowcore-io/flowcore-sdk/commit/2c740ea42875d41d51e2ea03d5fed75bfb1a62d6))

## [1.43.0](https://github.com/flowcore-io/flowcore-sdk/compare/v1.42.1...v1.43.0) (2025-05-05)


### Features

* **event-type:** :sparkles: add date filters for creation in sensitive data command ([df63dc9](https://github.com/flowcore-io/flowcore-sdk/commit/df63dc952a9dfebe1cace0b2ccdfe93b6d7859f6))

## [1.42.1](https://github.com/flowcore-io/flowcore-sdk/compare/v1.42.0...v1.42.1) (2025-05-02)


### Bug Fixes

* **event-type:** :art: add missing comma in import statement ([859a7ea](https://github.com/flowcore-io/flowcore-sdk/commit/859a7ea3113fc9510dd1fe3d006e6fcb447847f8))
* **event-type:** :bug: change createdAt type from TDate to TString ([ffb7f43](https://github.com/flowcore-io/flowcore-sdk/commit/ffb7f43cbd7b19443916d82742e1cea986fadc0d))

## [1.42.0](https://github.com/flowcore-io/flowcore-sdk/compare/v1.41.1...v1.42.0) (2025-05-02)


### Features

* **event-type:** :sparkles: add type parameter for removal options in sensitive data command ([fc5fd0b](https://github.com/flowcore-io/flowcore-sdk/commit/fc5fd0b92478c3c498d4fd50bbce78552ca7fda0))

## [1.41.1](https://github.com/flowcore-io/flowcore-sdk/compare/v1.41.0...v1.41.1) (2025-05-02)


### Bug Fixes

* **event-type:** :art: rename applicationId to application in sensitive data commands ([7a778cd](https://github.com/flowcore-io/flowcore-sdk/commit/7a778cd9609b3fd81463f5cd5741e4b455237ab6))

## [1.41.0](https://github.com/flowcore-io/flowcore-sdk/compare/v1.40.0...v1.41.0) (2025-05-02)


### Features

* **event-type:** :sparkles: add commands for listing and removing sensitive data ([09b9ce7](https://github.com/flowcore-io/flowcore-sdk/commit/09b9ce72a2b3cc77970c123a9fd61e4497ebcdbe))


### Bug Fixes

* **commands:** :fire: remove unnecessary blank line in index.ts ([1e894c8](https://github.com/flowcore-io/flowcore-sdk/commit/1e894c8a39f771640924ca00de8c7eaa3a284194))

## [1.40.0](https://github.com/flowcore-io/flowcore-sdk/compare/v1.39.0...v1.40.0) (2025-05-02)


### Features

* **event-type:** :sparkles: add commands for listing and removing sensitive data ([5ac30c1](https://github.com/flowcore-io/flowcore-sdk/commit/5ac30c1ac98d10464260da5a38953dc577bdda8a))


### Bug Fixes

* **event-type:** :art: format class declarations for better readability ([20509fa](https://github.com/flowcore-io/flowcore-sdk/commit/20509fac0eea9bdc0a1cf8cb7c8192e1592b89a2))

## [1.39.0](https://github.com/flowcore-io/flowcore-sdk/compare/v1.38.0...v1.39.0) (2025-05-01)


### Features

* **event-type:** :sparkles: add includeSensitiveData option to EventTypeInfoInput ([74d9fba](https://github.com/flowcore-io/flowcore-sdk/commit/74d9fba69f85eb20a4f1bebd8d06d5a48ee84a3f))

## [1.38.0](https://github.com/flowcore-io/flowcore-sdk/compare/v1.37.0...v1.38.0) (2025-05-01)


### Features

* **events:** :sparkles: add includeSensitiveData option to event list and fetch commands ([960e7e0](https://github.com/flowcore-io/flowcore-sdk/commit/960e7e0bb58f6351a14fd1d516e5409a60cd02c9))

## [1.37.0](https://github.com/flowcore-io/flowcore-sdk/compare/v1.36.1...v1.37.0) (2025-05-01)


### Features

* **event-type:** :sparkles: update PII to sensitive data terminology and add related commands ([3c85375](https://github.com/flowcore-io/flowcore-sdk/commit/3c85375f293b733d2bc1075ef396951532d91ba2))


### Bug Fixes

* **tenant:** :art: format class declarations for TenantDisableSensitiveDataCommand and TenantEnableSensitiveDataCommand ([facdca2](https://github.com/flowcore-io/flowcore-sdk/commit/facdca2385e392b152235a10b3d15c94f9f8f551))

## [1.36.1](https://github.com/flowcore-io/flowcore-sdk/compare/v1.36.0...v1.36.1) (2025-04-30)


### Bug Fixes

* **contracts:** :art: format PermissionSchema for consistency ([9f86f0b](https://github.com/flowcore-io/flowcore-sdk/commit/9f86f0be4e36905bf9f6a94bc20dd0cad27e17c1))
* **contracts:** :art: update PermissionSchema to include string type ([cf5e8a3](https://github.com/flowcore-io/flowcore-sdk/commit/cf5e8a34494e1e5cc1b19afb8c0a356610bcc61f))

## [1.36.0](https://github.com/flowcore-io/flowcore-sdk/compare/v1.35.3...v1.36.0) (2025-04-29)


### Features

* **contracts:** :sparkles: add PiiDefinition and PiiDefinitionSchema types ([3d616ec](https://github.com/flowcore-io/flowcore-sdk/commit/3d616ec63a1a5d2ceb2c1a271e660170fae811df))

## [1.35.3](https://github.com/flowcore-io/flowcore-sdk/compare/v1.35.2...v1.35.3) (2025-04-28)


### Bug Fixes

* **mod:** :art: improve import formatting and enhance type exports ([6ff8ebd](https://github.com/flowcore-io/flowcore-sdk/commit/6ff8ebda1542c5cf3545d84bc3124cee37345566))
* **mod:** :art: simplify import statements and enhance type exports ([672f4dd](https://github.com/flowcore-io/flowcore-sdk/commit/672f4dd80473b89156b75b420d9fe4d12a7fd7a9))

## [1.35.2](https://github.com/flowcore-io/flowcore-sdk/compare/v1.35.1...v1.35.2) (2025-04-27)


### Bug Fixes

* **event-type:** :art: enhance type definitions and add detailed schema documentation ([8da86d3](https://github.com/flowcore-io/flowcore-sdk/commit/8da86d3ab98b0de4e76c1f01ef8666cc8485caf5))

## [1.35.1](https://github.com/flowcore-io/flowcore-sdk/compare/v1.35.0...v1.35.1) (2025-04-27)


### Bug Fixes

* **event-type:** :bug: ensure pageSize does not exceed 100 ([90f868a](https://github.com/flowcore-io/flowcore-sdk/commit/90f868a761371bafcad1a6b20c931f1d2f89eb53))

## [1.35.0](https://github.com/flowcore-io/flowcore-sdk/compare/v1.34.0...v1.35.0) (2025-04-24)


### Features

* **event-type:** :sparkles: enhance PII masking schema with detailed field definitions ([955ec28](https://github.com/flowcore-io/flowcore-sdk/commit/955ec281f5d026cb4cf564a25d0cc0d977df70b6))


### Bug Fixes

* **event-type:** :art: simplify import statements and improve PII definition formatting ([8f8af77](https://github.com/flowcore-io/flowcore-sdk/commit/8f8af77d114e912b4b76e7f92559b50a6e56b0af))
* **event-type:** :art: update PII types for improved clarity and consistency ([b8f632a](https://github.com/flowcore-io/flowcore-sdk/commit/b8f632aeff64b5b438f45cc171eb56d2bb09745b))

## [1.34.0](https://github.com/flowcore-io/flowcore-sdk/compare/v1.33.2...v1.34.0) (2025-04-23)


### Features

* :sparkles: Add ability to change password associated with the container-registry ([303692d](https://github.com/flowcore-io/flowcore-sdk/commit/303692d885721084e3a89f8484fefa32e0aceb99))
* :sparkles: add ability to create container-registry through SDK ([197672e](https://github.com/flowcore-io/flowcore-sdk/commit/197672ea91ac180c0433219fa06428e7502d7e0c))
* :sparkles: Add ability to delete container-registries from a tenant ([6710632](https://github.com/flowcore-io/flowcore-sdk/commit/671063206d34cbdd6937cea016c0312f707f79a9))
* :sparkles: add ability to fetch container-registry by id and list registries ([ff36072](https://github.com/flowcore-io/flowcore-sdk/commit/ff360720da7e54ffc410e8f3636cee94cc89b005))
* :sparkles: add ability to update container-registry ([5ff069b](https://github.com/flowcore-io/flowcore-sdk/commit/5ff069b54d5ff4684d1f9d3097e68eedd3f47800))
* add custom command and bucket/event list commands ([ec37bc7](https://github.com/flowcore-io/flowcore-sdk/commit/ec37bc7125f85c03f3a5f3357d59e6fe11f145ae))
* add custom command and bucket/event list commands ([081c338](https://github.com/flowcore-io/flowcore-sdk/commit/081c3381db0a0b5d513fc9cc6fefce02fe071921))
* add iam role associations commands ([e7ea5b6](https://github.com/flowcore-io/flowcore-sdk/commit/e7ea5b615a9efa08acb71cfab4d2901ac810b5af))
* add iam role associations commands ([4760d8f](https://github.com/flowcore-io/flowcore-sdk/commit/4760d8f178b940c4e9054dececd9950e9b61f34e))
* Add notification client with WebSocket support ([f22730c](https://github.com/flowcore-io/flowcore-sdk/commit/f22730cd95957b9095ab5109a88503cfbb7730f4))
* Add notification client with WebSocket support ([f573957](https://github.com/flowcore-io/flowcore-sdk/commit/f57395798baecfb4f5385820912c996e5bc7e641))
* add permissions list command ([8c0bb59](https://github.com/flowcore-io/flowcore-sdk/commit/8c0bb594d9110f69209047ad252bf5e7a1a1a483))
* add permissions list command ([66c4f75](https://github.com/flowcore-io/flowcore-sdk/commit/66c4f75033a42458c5b4db7403b69188fd46b8e3))
* add retry to client ([b202c56](https://github.com/flowcore-io/flowcore-sdk/commit/b202c5660f42a02bbd45db043d48713effe658a6))
* add tenant to dataCore schema and remove v0 schemas ([f710f14](https://github.com/flowcore-io/flowcore-sdk/commit/f710f1427f86b7730162e05f0935829ae139534d))
* add tenant to dataCore schema and remove v0 schemas ([91158d2](https://github.com/flowcore-io/flowcore-sdk/commit/91158d25cb5838072a8785051dbcc82d28a0aa26))
* add tests ([9590ea8](https://github.com/flowcore-io/flowcore-sdk/commit/9590ea8f95b23e219615c3219ae52c042925893f))
* added method to override and exported command error ([e78a053](https://github.com/flowcore-io/flowcore-sdk/commit/e78a0534283d483ecac1c6bcd35637d452240380))
* **ai-agent-coordinator:** :sparkles: add AI Agent Coordinator operations and conversation management commands ([fea2033](https://github.com/flowcore-io/flowcore-sdk/commit/fea203321efcd1a99191f93c987087484afae535))
* **ai-agent-coordinator:** :sparkles: add ArtifactGetCommand for fetching artifacts by ID ([1955ed9](https://github.com/flowcore-io/flowcore-sdk/commit/1955ed97102c5f6cbdd7a551f8d18fb0cb706e2f))
* **ai-agent-coordinator:** :sparkles: add commands for managing conversation context and metadata ([68b003c](https://github.com/flowcore-io/flowcore-sdk/commit/68b003c651467b742e81a3106a3206bfd9b45e8e))
* **ai-agent-coordinator:** :sparkles: add InfoChunk and ErrorChunk interfaces ([ae5ad9c](https://github.com/flowcore-io/flowcore-sdk/commit/ae5ad9c840655042db5495dc03db017662b5fd76))
* **ai-agent-coordinator:** :sparkles: implement WebSocket client and conversation stream command ([63d9595](https://github.com/flowcore-io/flowcore-sdk/commit/63d95956622f30f36f731418c71384f9b2e00c9d))
* api key options for client ([e132756](https://github.com/flowcore-io/flowcore-sdk/commit/e1327568d7d66adddce2344a1ffad8d5c7348514))
* change client error message to include response body ([67ee317](https://github.com/flowcore-io/flowcore-sdk/commit/67ee31700dc48022f98f403a984eae28a0648cc2))
* change tenant fetch command to use rest api ([489f54f](https://github.com/flowcore-io/flowcore-sdk/commit/489f54fc506e48840ef8f911a6ce4d3d1aef93a1))
* change tenant fetch command to use rest api ([81bb088](https://github.com/flowcore-io/flowcore-sdk/commit/81bb08869313ddb2b91ad7820a901d481f82f83c))
* **command:** :sparkles: add support for dedicated URLs in command structure ([d80d56c](https://github.com/flowcore-io/flowcore-sdk/commit/d80d56cd4cea37e886315812fa85569d7ffa39f8))
* **commands:** :sparkles: Add fetch first and last timebuckets command ([f134e59](https://github.com/flowcore-io/flowcore-sdk/commit/f134e59e274740c6f460681944200082ab8fc69a))
* **commands:** :sparkles: add support for dedicated URLs in multiple command classes ([0d26cb5](https://github.com/flowcore-io/flowcore-sdk/commit/0d26cb5bad1bd9c75c186265dc09472cdc1c5493))
* **commands:** :sparkles: Add waitfordelete and waitfortruncate to new delete/truncate commands ([3ffcf57](https://github.com/flowcore-io/flowcore-sdk/commit/3ffcf5748f641df185bf8dc6984b8b7fdd7509a8))
* **commands:** :sparkles: Delete/truncate request commands for datacore, flowtype and eventtype ([418708c](https://github.com/flowcore-io/flowcore-sdk/commit/418708c91e3a5893618f059648f540be01bae8cc))
* **data-core:** :sparkles: add isDeleting and isTruncating fields to DataCoreSchema and DataCoreV0Schema ([b9dd8b2](https://github.com/flowcore-io/flowcore-sdk/commit/b9dd8b2dfa8291cc420c7659b1b60a169297dc4b))
* **data-core:** :sparkles: add isFlowcoreManaged, createdAt, and updatedAt fields to DataCore schema ([f4c1acb](https://github.com/flowcore-io/flowcore-sdk/commit/f4c1acbb0794459a3292b6c44fe7ffe250fb1fe0))
* delete protected renamed to delete protection ([181a7ae](https://github.com/flowcore-io/flowcore-sdk/commit/181a7ae857b1ede5ada394ccd8ffd1385b733aa1))
* Enhance NotificationClient with dynamic data fetching ([7398919](https://github.com/flowcore-io/flowcore-sdk/commit/739891977d862fedc06154ef4b936187f638fa34))
* **event-type:** :sparkles: add optional PII mask field to EventTypeCreateInput and EventTypeUpdateInput ([7e7b5e0](https://github.com/flowcore-io/flowcore-sdk/commit/7e7b5e0e1c295282241cfb0f9a5bf6de4d1c82ee))
* **event-type:** :sparkles: add PII mask configuration to EventTypeCreateCommand ([3a1ccc2](https://github.com/flowcore-io/flowcore-sdk/commit/3a1ccc239bbfeb164f4537c28275df4f07751239))
* **event-type:** :sparkles: add piiEnabled field to EventTypeCreateInput and EventTypeUpdateInput ([4c25258](https://github.com/flowcore-io/flowcore-sdk/commit/4c252584dfd66d9c420de2412d0e408283038e41))
* **event-type:** :sparkles: enable piiEnabled in EventTypeCreateCommand ([8d329cf](https://github.com/flowcore-io/flowcore-sdk/commit/8d329cf4841643aadb9fe8a57c2f0f7d89586996))
* **exports:** :technologist: export parsed helper method ([4f781bc](https://github.com/flowcore-io/flowcore-sdk/commit/4f781bcf1ca0169f8b8b4361b201e2f38ea61d7c))
* Improve WebSocket compatibility and data parsing in NotificationClient ([b2867d3](https://github.com/flowcore-io/flowcore-sdk/commit/b2867d397ac3db2ca8894a738c3ef18ed1805775))
* refactor and new commands ([2607f19](https://github.com/flowcore-io/flowcore-sdk/commit/2607f19809e791b0aa9b261d22a9df2989e17f22))
* refactor and new commands ([b3cb108](https://github.com/flowcore-io/flowcore-sdk/commit/b3cb1087f47d48c34571515aa690b6a995597f94))
* release on npm also ([a53921d](https://github.com/flowcore-io/flowcore-sdk/commit/a53921d0e384ca6897f089af614692b841ff7087))
* remove deprecated commands ([4b49c13](https://github.com/flowcore-io/flowcore-sdk/commit/4b49c13737ff49cb9a384c15fe292a3efdb0c2b8))
* remove deprecated commands ([4b78d07](https://github.com/flowcore-io/flowcore-sdk/commit/4b78d078ff4d0587f3bbdc2100485b93595b76aa))
* rework dedicated tenant ([45e1887](https://github.com/flowcore-io/flowcore-sdk/commit/45e1887e4468db9ba18964ebac0cdf326e1763fa))
* **security:** :sparkles: add commands for exchanging Personal Access Tokens (PAT) ([8b42470](https://github.com/flowcore-io/flowcore-sdk/commit/8b42470423d8904bd210e887f4377751f0b8981a))
* **security:** :sparkles: add commands for managing Personal Access Tokens (PAT) ([4c3760a](https://github.com/flowcore-io/flowcore-sdk/commit/4c3760aa880c8bbd793b64a9653080fa308b64e7))
* **tenant:** :sparkles: add commands to enable and disable PII for tenants ([7772e21](https://github.com/flowcore-io/flowcore-sdk/commit/7772e212ee75fe526eeb0044677014d4b43935a0))
* **tenant:** :sparkles: add configurationRepoCredentials to tenant schema ([69e5c10](https://github.com/flowcore-io/flowcore-sdk/commit/69e5c10dd9d8b5a2b8f8f1ff36055cd280182142))
* **tenant:** :sparkles: add optional PII enabled field to TenantSchema ([c36d269](https://github.com/flowcore-io/flowcore-sdk/commit/c36d26921b221dce2411701ed7d0f32326c8ea01))
* **tenant:** :sparkles: Add tenant name to ID translation command ([7d16207](https://github.com/flowcore-io/flowcore-sdk/commit/7d1620762a5b99b9ae9cb9b25d07b9222fdd5e9f))
* use v2 rest ([7ae42fa](https://github.com/flowcore-io/flowcore-sdk/commit/7ae42fae697385885986e1190385d571839473aa))


### Bug Fixes

* :bug: Fix parse error when deleting container registry because return body is null ([2e6be5e](https://github.com/flowcore-io/flowcore-sdk/commit/2e6be5e38612f3a6ccf044aebb12c7ccf75b3b7e))
* add deleting and truncating ([d0333a2](https://github.com/flowcore-io/flowcore-sdk/commit/d0333a2ffe2a136b981a9e41b440df0c8bcd0be2))
* add eventtype truncate command ([1f8d4b0](https://github.com/flowcore-io/flowcore-sdk/commit/1f8d4b0afa89e427b5835fa933208f6508d0c578))
* add explicit return ([5b30642](https://github.com/flowcore-io/flowcore-sdk/commit/5b3064238fd0c353c43ce9b7af5d42a434ff6e6f))
* add explicit type for permission schema ([d541a83](https://github.com/flowcore-io/flowcore-sdk/commit/d541a8321a7c238df7ea29cc344e99d1f8a7ae44))
* add github actions and test runner ([e86fde7](https://github.com/flowcore-io/flowcore-sdk/commit/e86fde70eaa716efe23e49af966bbc29975bc641))
* add github actions and test runner ([49bfaea](https://github.com/flowcore-io/flowcore-sdk/commit/49bfaea070d5773710f1471766f3abd191680abf))
* add isopen and isconnecting to notification client ([040ce28](https://github.com/flowcore-io/flowcore-sdk/commit/040ce28a9134e972863e0eeefb7d8bb441e798e1))
* add isopen and isconnecting to notification client ([fa90737](https://github.com/flowcore-io/flowcore-sdk/commit/fa907373c05a255889978190bea9a6e3750b18f9))
* add more tests ([814cb94](https://github.com/flowcore-io/flowcore-sdk/commit/814cb943df9cf5934530dfeec8db7167c4cc1273))
* add readme ([9fbeff5](https://github.com/flowcore-io/flowcore-sdk/commit/9fbeff5e985234f398bd916df2ad3e9d1188aa21))
* add return types ([c51fbac](https://github.com/flowcore-io/flowcore-sdk/commit/c51fbac0d4fd1ac6208451837fb192afa3ffa6bb))
* add role list command ([9d7909e](https://github.com/flowcore-io/flowcore-sdk/commit/9d7909ea4cce70ca173715fb6ac5dd4dc799015c))
* add role list command ([c7f5695](https://github.com/flowcore-io/flowcore-sdk/commit/c7f56958426e86fc753742d3390dcd7225cbcc78))
* add secret list and variable list ([75bf201](https://github.com/flowcore-io/flowcore-sdk/commit/75bf2013e8539aeb1f92ebcd5fdb96c197f6731e))
* add temp list datacore command ([5004bea](https://github.com/flowcore-io/flowcore-sdk/commit/5004beac0e194a063b6a61f261eb3c5298cf0de7))
* add tenant arg to fetch datacore ([92b5e29](https://github.com/flowcore-io/flowcore-sdk/commit/92b5e296031d728c90b1f965033ee090bd8e06f2))
* add tenant list and api key list ([18cfb18](https://github.com/flowcore-io/flowcore-sdk/commit/18cfb18286342a3e51595d648b369cd7195def33))
* add tenant to event ([62d2cda](https://github.com/flowcore-io/flowcore-sdk/commit/62d2cda90ba8cfcbdefb69a8dff0050bc31802ab))
* add websocket import ([073aa8c](https://github.com/flowcore-io/flowcore-sdk/commit/073aa8ce2c7f1bd548bc762816f480f00f6ee126))
* added more commands ([feef2ad](https://github.com/flowcore-io/flowcore-sdk/commit/feef2adc7be749f126c9d10a454dbc195e2198d6))
* **ai-agent-coordinator:** :art: clean up command class implementations and formatting ([875106a](https://github.com/flowcore-io/flowcore-sdk/commit/875106a38543dedc7ed6bd2c3dedc3a9b09dbe3a))
* **ai-agent-coordinator:** :art: clean up import formatting in conversation test ([cb8a258](https://github.com/flowcore-io/flowcore-sdk/commit/cb8a258027409baa501a77141aef6a51009db2ec))
* **ai-agent-coordinator:** :art: clean up import formatting in websocket-client test ([9a8c2ff](https://github.com/flowcore-io/flowcore-sdk/commit/9a8c2ffa61ac4aec47ca387cafece5525a1812f0))
* **ai-agent-coordinator:** :art: enhance WebSocket command structure and improve error handling ([b7f9bff](https://github.com/flowcore-io/flowcore-sdk/commit/b7f9bffba95dc28f077d2565940b3f21b0ea4e55))
* **ai-agent-coordinator:** :art: ensure artifactId is a string in ArtifactGetCommand ([4e88025](https://github.com/flowcore-io/flowcore-sdk/commit/4e880251dddbb9ee068a4cc195cfc7e71d371d03))
* **ai-agent-coordinator:** :art: improve class formatting in command files ([5d574fb](https://github.com/flowcore-io/flowcore-sdk/commit/5d574fb31a2ee793aff32c7a2912e600276ea5e4))
* **ai-agent-coordinator:** :art: make conversationId optional in ConversationStreamConfig ([c0ea7dc](https://github.com/flowcore-io/flowcore-sdk/commit/c0ea7dce6137a957bc2f972ea38709d7f378fa40))
* **ai-agent-coordinator:** :art: remove unnecessary interface implementation in command classes ([18a26de](https://github.com/flowcore-io/flowcore-sdk/commit/18a26dee0a96ebdb014478f97c2341143dac7aaa))
* **ai-agent-coordinator:** :art: reorder import statements in artifact-get command ([54e4b8d](https://github.com/flowcore-io/flowcore-sdk/commit/54e4b8ddf88af4a755a62036e938dbe86c91ac72))
* **ai-agent-coordinator:** :art: update artifact schema type and clean up imports ([c195c27](https://github.com/flowcore-io/flowcore-sdk/commit/c195c27ca5cde6d529cbc62492e0daa848837b8d))
* **ai-agent-coordinator:** :art: update WebSocket path and improve payload serialization ([60c8f80](https://github.com/flowcore-io/flowcore-sdk/commit/60c8f803f104bc77848617eb90482b3544d416c1))
* **ai-agent-coordinator:** :art: update WebSocket path format in conversation stream command ([2765218](https://github.com/flowcore-io/flowcore-sdk/commit/276521843729dbbc3755fd63b923e59b3066f9a7))
* allow api key in notification client ([62269e9](https://github.com/flowcore-io/flowcore-sdk/commit/62269e94e3fee0fcb7a38c30cd8a595982ea1af9))
* and again ([fa56cd4](https://github.com/flowcore-io/flowcore-sdk/commit/fa56cd4830d13b05c2b4c6048b4447e6d380af8c))
* and again ([de86297](https://github.com/flowcore-io/flowcore-sdk/commit/de86297dccba09af1541468125749ff4f567f3a6))
* change client options ([d4d7553](https://github.com/flowcore-io/flowcore-sdk/commit/d4d75532135c91c862cf46d407a3afea990a5cea))
* change datacore list command ([5b75ed9](https://github.com/flowcore-io/flowcore-sdk/commit/5b75ed9a11410404e585800d782951c3a96451f6))
* change union literals to string (to make forward compatible) ([9b8c14d](https://github.com/flowcore-io/flowcore-sdk/commit/9b8c14d3b25485e2b3ca26a5fbdb86c35e2a493d))
* choose files to include in publish ([9cc35a9](https://github.com/flowcore-io/flowcore-sdk/commit/9cc35a937f2a2342ece9319a1dc25407bfcab8df))
* command set method ([0d74a68](https://github.com/flowcore-io/flowcore-sdk/commit/0d74a68c058c4671765abaac3788f74dd1c86c1d))
* **command:** :art: update getRequest method to include direct parameter ([dcb9ac9](https://github.com/flowcore-io/flowcore-sdk/commit/dcb9ac9a4a08935547d18df68c114dbdafbf0412))
* **command:** :bug: remove debug logs for dedicated base URL retrieval ([bd81ec2](https://github.com/flowcore-io/flowcore-sdk/commit/bd81ec21528b22c33fb5b5ee996ec661eefec2db))
* **commands:** :fire: remove unnecessary blank line in index.ts ([4aa12ee](https://github.com/flowcore-io/flowcore-sdk/commit/4aa12eecd9ea6e5a444dd23490feb1cbded2918d))
* **commands:** :poop: add debug logs for dedicated base URL retrieval ([af97d4c](https://github.com/flowcore-io/flowcore-sdk/commit/af97d4c90c48f87a4be5154d1bc120d9e3559d7c))
* **container-registry:** :bug: Update import statements for container registry commands ([802e15a](https://github.com/flowcore-io/flowcore-sdk/commit/802e15a05616b41da49032c579291940e9cd5057))
* cursor is string ([b837899](https://github.com/flowcore-io/flowcore-sdk/commit/b8378992329a700d1673c4b2111ea4a2ac72e4ff))
* **data-core:** :art: add missing comma in DataCoreSchema definition ([49bd60e](https://github.com/flowcore-io/flowcore-sdk/commit/49bd60e74e537bd4797e15abdd1b708e28211f67))
* **data-core:** :art: make isFlowcoreManaged optional and remove createdAt/updatedAt fields from DataCore schema ([5eb27e2](https://github.com/flowcore-io/flowcore-sdk/commit/5eb27e24426f35563e2a5e9e5861fd1bf6d56cb8))
* disable retry for create resource commands ([3a7c172](https://github.com/flowcore-io/flowcore-sdk/commit/3a7c172273b8fc581cf38e8faec23fe1e3805b5c))
* disable retry for create resource commands ([c97f990](https://github.com/flowcore-io/flowcore-sdk/commit/c97f99017aaf6deef7ca431a61b5b4c322c3788f))
* do not reconnect on 1005 ([4949d97](https://github.com/flowcore-io/flowcore-sdk/commit/4949d978c98412a5019a0cd6614d418cad10dc59))
* dont run fmt before release ([6357247](https://github.com/flowcore-io/flowcore-sdk/commit/6357247c556309da8907dec4aec1ad6ba5f917f4))
* **event-type:** :art: make piiEnabled field optional in EventTypeCreateInput and EventTypeUpdateInput ([b59031d](https://github.com/flowcore-io/flowcore-sdk/commit/b59031d2b122f9ac87232024b1dc070722298d04))
* **event-type:** :art: remove isActive field from EventTypeSchema ([624877a](https://github.com/flowcore-io/flowcore-sdk/commit/624877a58f4f310280c41f96033b066721c81eb8))
* **event-type:** :bug: add tenant to EventListCommand ([7b7e989](https://github.com/flowcore-io/flowcore-sdk/commit/7b7e9898bab300d55261d53667f704193b373620))
* **event-type:** :bug: update piiMask type to allow null values ([13b9ca0](https://github.com/flowcore-io/flowcore-sdk/commit/13b9ca02b7fbee48482704b4758a8b34aed58ed7))
* **event-type:** :sparkles: add piiMask initialization in EventType tests ([9666cc5](https://github.com/flowcore-io/flowcore-sdk/commit/9666cc5dcace9cb4db7c180c2fd2ac24b86ff21a))
* export new commands ([84264cd](https://github.com/flowcore-io/flowcore-sdk/commit/84264cd136c1b03ab10a83e5f59b777193f927a4))
* expose command class + add v2 events commands ([c3ac222](https://github.com/flowcore-io/flowcore-sdk/commit/c3ac222613ca82c6e8ba364ca6ffc67b356b6a3f))
* expose flowcore event ([cd20a6c](https://github.com/flowcore-io/flowcore-sdk/commit/cd20a6c10591613f7813a52120395aa87311aba2))
* fix auth interface ([077b727](https://github.com/flowcore-io/flowcore-sdk/commit/077b727bb24234b58036cca6aba5aad5f7b310d0))
* fix event type model ([c5a2168](https://github.com/flowcore-io/flowcore-sdk/commit/c5a216896c1ab1d69fca9b2ef7a86de46a24f1cc))
* fix eventtypeinfo command ([72e04e2](https://github.com/flowcore-io/flowcore-sdk/commit/72e04e2290913a10660dd4c872e5b9ec4c50067f))
* fix fetch events ([3817721](https://github.com/flowcore-io/flowcore-sdk/commit/3817721b697d1092acfdf6868861f9fe9770b6ba))
* fix gh actions ([09ed38d](https://github.com/flowcore-io/flowcore-sdk/commit/09ed38d6a93340271efce83b37a4e3352600ebd1))
* fix import ([e78844d](https://github.com/flowcore-io/flowcore-sdk/commit/e78844db2acb969d3800d319627ce2833502f606))
* fix import of rxjs ([3dcc724](https://github.com/flowcore-io/flowcore-sdk/commit/3dcc724d1ae1884441ba26b9c3abf5d24c67edd0))
* fix imports ([e6cf6b9](https://github.com/flowcore-io/flowcore-sdk/commit/e6cf6b92596dbaad48938818e4d62180c508b401))
* fix npm package url ([12e38d0](https://github.com/flowcore-io/flowcore-sdk/commit/12e38d07277a62e1bf8b8ce30cc88a02769a6ecd))
* fix tests ([ea249d4](https://github.com/flowcore-io/flowcore-sdk/commit/ea249d4c3d1076df4f4cba521bf97316a57769aa))
* fix tests ([99ffaf8](https://github.com/flowcore-io/flowcore-sdk/commit/99ffaf859040d6f057c522a27f2d53d6963b1fd0))
* fix typo ([9485cf7](https://github.com/flowcore-io/flowcore-sdk/commit/9485cf72072c74e31c2c08fcf1fa14d052299b84))
* fix typos in comments ([551e257](https://github.com/flowcore-io/flowcore-sdk/commit/551e25720926cb2b2b4f028f5a1b717c54eb8fdf))
* **flowcore-client:** :art: update import statement for Tenant type to use type-only import ([448580e](https://github.com/flowcore-io/flowcore-sdk/commit/448580ef38dc8130178ed2df55e2c976ea6740f0))
* flowtype delete request ([66488ff](https://github.com/flowcore-io/flowcore-sdk/commit/66488ffccef62f6eefb0661c6166f3ff5bb6a82f))
* force ([388db43](https://github.com/flowcore-io/flowcore-sdk/commit/388db43bd22bbe4ccd724f34ca1956bb8c42b192))
* handle error response in tenant list ([0cbf9f5](https://github.com/flowcore-io/flowcore-sdk/commit/0cbf9f5c8d526c1d1ebe2d22624f02c603115130))
* ignore 403 from tenant fetch command ([c9c49df](https://github.com/flowcore-io/flowcore-sdk/commit/c9c49df3e61d0d93bb795d59e52b7202d65d805f))
* ignore 403 from tenant fetch command ([984f1da](https://github.com/flowcore-io/flowcore-sdk/commit/984f1da2ca75377ef590ca07fd46ea88b507f365))
* import node buffer ([6e6caa0](https://github.com/flowcore-io/flowcore-sdk/commit/6e6caa0707bb58987939e39898b32e574e7194f8))
* Improve tenant and connection handling in NotificationClient ([0fd04c2](https://github.com/flowcore-io/flowcore-sdk/commit/0fd04c22db8a585786bea1fed15a6cbbb3d8f265))
* interface fix ([32cde1f](https://github.com/flowcore-io/flowcore-sdk/commit/32cde1f129cc0a94b3497ece0ac9da6431a56c96))
* limit invalid response to 1000 chars and add test ([93a8dfe](https://github.com/flowcore-io/flowcore-sdk/commit/93a8dfe75e68617e85c30d75c171a9713b8f5730))
* lint fix ([e9da973](https://github.com/flowcore-io/flowcore-sdk/commit/e9da97398696d9f8294501dc7a5fadd5a20f92ff))
* make description in update optional ([5b86c38](https://github.com/flowcore-io/flowcore-sdk/commit/5b86c387b4c1b414fe94c10a9c56d069dc772138))
* move release please files ([ef8884d](https://github.com/flowcore-io/flowcore-sdk/commit/ef8884d3866b40dc791aee7a6c816b68e73906cc))
* next cursor in timebuckets is a number ([4cfb89f](https://github.com/flowcore-io/flowcore-sdk/commit/4cfb89f58bf69898df3e7dd9bbe2c28ff93078de))
* output errors in invalid response exception ([c5c9c58](https://github.com/flowcore-io/flowcore-sdk/commit/c5c9c58841a2f91b995cf938293ab024fbc1118a))
* permissions should never return action.all (*) ([d28c20d](https://github.com/flowcore-io/flowcore-sdk/commit/d28c20d43f41db560c535fcb12c6e97ceeae2ec9))
* permissions should never return action.all (*) ([48190e2](https://github.com/flowcore-io/flowcore-sdk/commit/48190e29f703ae6b0eae087d9dcae5aea66c410e))
* **readme:** :memo: add documentation for retrieving specific artifacts by ID ([26a49a3](https://github.com/flowcore-io/flowcore-sdk/commit/26a49a363a4c490dbbb5b02199ccfc2738ccedc7))
* refactor ([5fb0d3b](https://github.com/flowcore-io/flowcore-sdk/commit/5fb0d3b67cf5fad194bb30bc044473e438026244))
* refactor ([14a6f56](https://github.com/flowcore-io/flowcore-sdk/commit/14a6f5643affa4eceb1b905e47a4ed25cd1edcce))
* release npm ([e87287f](https://github.com/flowcore-io/flowcore-sdk/commit/e87287f5b7b47145733e7b1c8835a185e1f84f10))
* release npm ([0f77599](https://github.com/flowcore-io/flowcore-sdk/commit/0f77599d6b476219b700e1beccf3e8e77a0caecd))
* remove import ([4b76831](https://github.com/flowcore-io/flowcore-sdk/commit/4b7683191ecd7cab84e814ec1285e90f5b9ac320))
* remove node-cache ([ddc409d](https://github.com/flowcore-io/flowcore-sdk/commit/ddc409d22100a12252968d8afdd5bf66a0eff28d))
* remove none from tenant dedicated status ([38a970a](https://github.com/flowcore-io/flowcore-sdk/commit/38a970ab10aa89d405eb71471330e358f0086b41))
* rename url params ([395b47d](https://github.com/flowcore-io/flowcore-sdk/commit/395b47ddd57f2f79693eacb91fa14aeb5ba43332))
* **security:** :art: remove unused import for PAT and PATSchema ([4d281d6](https://github.com/flowcore-io/flowcore-sdk/commit/4d281d6bf75f122448f9d62aa395d95b96faf221))
* **security:** :art: update PATSchema to use optional description and add createdAt field ([389907f](https://github.com/flowcore-io/flowcore-sdk/commit/389907fec1e060a3cb99cc3231a6fe86696ff035))
* **tenant:** :art: change TOptional import to type import ([8f0c139](https://github.com/flowcore-io/flowcore-sdk/commit/8f0c139bed38283af763badd8238071759759337))
* **tenant:** :art: Improve type definitions for tenant translate name to ID schema ([232c441](https://github.com/flowcore-io/flowcore-sdk/commit/232c4417b34b42130f093a10f0daf7657e011c32))
* **tenant:** :art: make configurationRepoCredentials optional in tenant schema ([a9324fd](https://github.com/flowcore-io/flowcore-sdk/commit/a9324fd8ed381a77bfb79b889eaa69ed7950d13a))
* **tenant:** :art: make configurationRepoCredentials required in tenant schema ([8fc755d](https://github.com/flowcore-io/flowcore-sdk/commit/8fc755dba5afccac58a034c14fb5881c4868a653))
* **tenant:** :art: remove unused TOptional type from tenant schema ([d757d09](https://github.com/flowcore-io/flowcore-sdk/commit/d757d09dd8eb211a4730822c04ea374463d0b347))
* **tenant:** :recycle: Simplify tenant configuration schema ([4f1bbcb](https://github.com/flowcore-io/flowcore-sdk/commit/4f1bbcb80329148ef5d68726600a246eaee34de5))
* **tests:** :bug: Fix memory leaks in NodeCache timers by adding close() method ([407d348](https://github.com/flowcore-io/flowcore-sdk/commit/407d348f2d9eaec79fa8cb15229224b13d562f90))
* tiebucket input cursor is number ([67515dd](https://github.com/flowcore-io/flowcore-sdk/commit/67515dd731343b81c76512172572f5362e56535c))
* try ([6cf5e3e](https://github.com/flowcore-io/flowcore-sdk/commit/6cf5e3e34a6be2b355c15a2144d2250b06e6b2e5))
* try again ([fa56cd4](https://github.com/flowcore-io/flowcore-sdk/commit/fa56cd4830d13b05c2b4c6048b4447e6d380af8c))
* try again ([816665f](https://github.com/flowcore-io/flowcore-sdk/commit/816665ff80632ffcfe1835ca3ada34d7c560b7f1))
* try monorepo ([fa56cd4](https://github.com/flowcore-io/flowcore-sdk/commit/fa56cd4830d13b05c2b4c6048b4447e6d380af8c))
* try monorepo ([fa56cd4](https://github.com/flowcore-io/flowcore-sdk/commit/fa56cd4830d13b05c2b4c6048b4447e6d380af8c))
* try monorepo ([849b01d](https://github.com/flowcore-io/flowcore-sdk/commit/849b01da4080e8c938653c6a5fdb32d9031a6439))
* try to fix gh actions ([297ecd3](https://github.com/flowcore-io/flowcore-sdk/commit/297ecd369eb745136e1ff49bbd82eb2ee241c01a))
* try to fix gh actions ([9fbd02f](https://github.com/flowcore-io/flowcore-sdk/commit/9fbd02f03e287b08b5689e85edafadff77202086))
* update deno.lock file ([b2e90bc](https://github.com/flowcore-io/flowcore-sdk/commit/b2e90bc0b0ee917764d0628277f0aa0e793b3da5))
* update lock file ([178f15e](https://github.com/flowcore-io/flowcore-sdk/commit/178f15e3f62f5d775992a126e7b9d38b0a4278fc))
* update lock file ([fa56cd4](https://github.com/flowcore-io/flowcore-sdk/commit/fa56cd4830d13b05c2b4c6048b4447e6d380af8c))
* update lock file ([3291649](https://github.com/flowcore-io/flowcore-sdk/commit/3291649080e6e53543352e4b9969a35095ecc5c0))
* update readme ([bf233bc](https://github.com/flowcore-io/flowcore-sdk/commit/bf233bc27b15892b5813c2121b7221d08c7b7d63))
* update readme ([3ffbe49](https://github.com/flowcore-io/flowcore-sdk/commit/3ffbe499e6014e64a8c420eead2763539cb5412c))
* use code 1000 when manually disconnecting ([c83202d](https://github.com/flowcore-io/flowcore-sdk/commit/c83202d42e23aeb3d41cfc93ee131b21b2ba11f6))
* use event from contracts ([9d6e861](https://github.com/flowcore-io/flowcore-sdk/commit/9d6e8619d0bd53e954572cce80810f9699bc68df))
* use retryable status codes ([89a8919](https://github.com/flowcore-io/flowcore-sdk/commit/89a8919492c55614851779ff77ddc3f7fcde51e0))
* **websocket-client:** :art: improve WebSocket URL construction and logging ([9d2ca4e](https://github.com/flowcore-io/flowcore-sdk/commit/9d2ca4e0570cd38e1af137c7520ec692c0f972aa))
* **websocket-client:** :bug: simplify WebSocket open state handling ([6fe00ae](https://github.com/flowcore-io/flowcore-sdk/commit/6fe00ae5d07becc7d4d96cbc1fa5c02a0e76f06a))

## [1.33.2](https://github.com/flowcore-io/flowcore-sdk/compare/v1.33.1...v1.33.2) (2025-04-23)


### Bug Fixes

* **event-type:** :bug: update piiMask type to allow null values ([13b9ca0](https://github.com/flowcore-io/flowcore-sdk/commit/13b9ca02b7fbee48482704b4758a8b34aed58ed7))

## [1.33.1](https://github.com/flowcore-io/flowcore-sdk/compare/v1.33.0...v1.33.1) (2025-04-23)


### Bug Fixes

* **event-type:** :art: make piiEnabled field optional in EventTypeCreateInput and EventTypeUpdateInput ([b59031d](https://github.com/flowcore-io/flowcore-sdk/commit/b59031d2b122f9ac87232024b1dc070722298d04))

## [1.33.0](https://github.com/flowcore-io/flowcore-sdk/compare/v1.32.0...v1.33.0) (2025-04-23)


### Features

* **event-type:** :sparkles: add piiEnabled field to EventTypeCreateInput and EventTypeUpdateInput ([4c25258](https://github.com/flowcore-io/flowcore-sdk/commit/4c252584dfd66d9c420de2412d0e408283038e41))


### Bug Fixes

* **event-type:** :art: remove isActive field from EventTypeSchema ([624877a](https://github.com/flowcore-io/flowcore-sdk/commit/624877a58f4f310280c41f96033b066721c81eb8))

## [1.32.0](https://github.com/flowcore-io/flowcore-sdk/compare/v1.31.0...v1.32.0) (2025-04-22)


### Features

* **event-type:** :sparkles: add PII mask configuration to EventTypeCreateCommand ([3a1ccc2](https://github.com/flowcore-io/flowcore-sdk/commit/3a1ccc239bbfeb164f4537c28275df4f07751239))


### Bug Fixes

* **event-type:** :sparkles: add piiMask initialization in EventType tests ([9666cc5](https://github.com/flowcore-io/flowcore-sdk/commit/9666cc5dcace9cb4db7c180c2fd2ac24b86ff21a))

## [1.31.0](https://github.com/flowcore-io/flowcore-sdk/compare/v1.30.0...v1.31.0) (2025-04-22)


### Features

* **event-type:** :sparkles: add optional PII mask field to EventTypeCreateInput and EventTypeUpdateInput ([7e7b5e0](https://github.com/flowcore-io/flowcore-sdk/commit/7e7b5e0e1c295282241cfb0f9a5bf6de4d1c82ee))

## [1.30.0](https://github.com/flowcore-io/flowcore-sdk/compare/v1.29.0...v1.30.0) (2025-04-16)


### Features

* **tenant:** :sparkles: add optional PII enabled field to TenantSchema ([c36d269](https://github.com/flowcore-io/flowcore-sdk/commit/c36d26921b221dce2411701ed7d0f32326c8ea01))


### Bug Fixes

* **tenant:** :art: change TOptional import to type import ([8f0c139](https://github.com/flowcore-io/flowcore-sdk/commit/8f0c139bed38283af763badd8238071759759337))

## [1.29.0](https://github.com/flowcore-io/flowcore-sdk/compare/v1.28.1...v1.29.0) (2025-04-16)


### Features

* **tenant:** :sparkles: add commands to enable and disable PII for tenants ([7772e21](https://github.com/flowcore-io/flowcore-sdk/commit/7772e212ee75fe526eeb0044677014d4b43935a0))


### Bug Fixes

* **commands:** :fire: remove unnecessary blank line in index.ts ([4aa12ee](https://github.com/flowcore-io/flowcore-sdk/commit/4aa12eecd9ea6e5a444dd23490feb1cbded2918d))

## [1.28.1](https://github.com/flowcore-io/flowcore-sdk/compare/v1.28.0...v1.28.1) (2025-04-15)


### Bug Fixes

* **data-core:** :art: add missing comma in DataCoreSchema definition ([49bd60e](https://github.com/flowcore-io/flowcore-sdk/commit/49bd60e74e537bd4797e15abdd1b708e28211f67))
* **data-core:** :art: make isFlowcoreManaged optional and remove createdAt/updatedAt fields from DataCore schema ([5eb27e2](https://github.com/flowcore-io/flowcore-sdk/commit/5eb27e24426f35563e2a5e9e5861fd1bf6d56cb8))

## [1.28.0](https://github.com/flowcore-io/flowcore-sdk/compare/v1.27.0...v1.28.0) (2025-04-15)


### Features

* **data-core:** :sparkles: add isFlowcoreManaged, createdAt, and updatedAt fields to DataCore schema ([f4c1acb](https://github.com/flowcore-io/flowcore-sdk/commit/f4c1acbb0794459a3292b6c44fe7ffe250fb1fe0))

## [1.27.0](https://github.com/flowcore-io/flowcore-sdk/compare/v1.26.4...v1.27.0) (2025-04-14)


### Features

* **ai-agent-coordinator:** :sparkles: add InfoChunk and ErrorChunk interfaces ([ae5ad9c](https://github.com/flowcore-io/flowcore-sdk/commit/ae5ad9c840655042db5495dc03db017662b5fd76))

## [1.26.4](https://github.com/flowcore-io/flowcore-sdk/compare/v1.26.3...v1.26.4) (2025-04-14)


### Bug Fixes

* **ai-agent-coordinator:** :art: make conversationId optional in ConversationStreamConfig ([c0ea7dc](https://github.com/flowcore-io/flowcore-sdk/commit/c0ea7dce6137a957bc2f972ea38709d7f378fa40))

## [1.26.3](https://github.com/flowcore-io/flowcore-sdk/compare/v1.26.2...v1.26.3) (2025-04-10)


### Bug Fixes

* **ai-agent-coordinator:** :art: update WebSocket path format in conversation stream command ([2765218](https://github.com/flowcore-io/flowcore-sdk/commit/276521843729dbbc3755fd63b923e59b3066f9a7))
* **websocket-client:** :art: improve WebSocket URL construction and logging ([9d2ca4e](https://github.com/flowcore-io/flowcore-sdk/commit/9d2ca4e0570cd38e1af137c7520ec692c0f972aa))

## [1.26.2](https://github.com/flowcore-io/flowcore-sdk/compare/v1.26.1...v1.26.2) (2025-04-10)


### Bug Fixes

* **ai-agent-coordinator:** :art: clean up import formatting in websocket-client test ([9a8c2ff](https://github.com/flowcore-io/flowcore-sdk/commit/9a8c2ffa61ac4aec47ca387cafece5525a1812f0))
* **ai-agent-coordinator:** :art: update WebSocket path and improve payload serialization ([60c8f80](https://github.com/flowcore-io/flowcore-sdk/commit/60c8f803f104bc77848617eb90482b3544d416c1))

## [1.26.1](https://github.com/flowcore-io/flowcore-sdk/compare/v1.26.0...v1.26.1) (2025-04-10)


### Bug Fixes

* **ai-agent-coordinator:** :art: improve class formatting in command files ([5d574fb](https://github.com/flowcore-io/flowcore-sdk/commit/5d574fb31a2ee793aff32c7a2912e600276ea5e4))
* **ai-agent-coordinator:** :art: remove unnecessary interface implementation in command classes ([18a26de](https://github.com/flowcore-io/flowcore-sdk/commit/18a26dee0a96ebdb014478f97c2341143dac7aaa))

## [1.26.0](https://github.com/flowcore-io/flowcore-sdk/compare/v1.25.0...v1.26.0) (2025-04-10)


### Features

* **ai-agent-coordinator:** :sparkles: add ArtifactGetCommand for fetching artifacts by ID ([1955ed9](https://github.com/flowcore-io/flowcore-sdk/commit/1955ed97102c5f6cbdd7a551f8d18fb0cb706e2f))


### Bug Fixes

* **ai-agent-coordinator:** :art: clean up import formatting in conversation test ([cb8a258](https://github.com/flowcore-io/flowcore-sdk/commit/cb8a258027409baa501a77141aef6a51009db2ec))
* **ai-agent-coordinator:** :art: ensure artifactId is a string in ArtifactGetCommand ([4e88025](https://github.com/flowcore-io/flowcore-sdk/commit/4e880251dddbb9ee068a4cc195cfc7e71d371d03))
* **ai-agent-coordinator:** :art: reorder import statements in artifact-get command ([54e4b8d](https://github.com/flowcore-io/flowcore-sdk/commit/54e4b8ddf88af4a755a62036e938dbe86c91ac72))
* **ai-agent-coordinator:** :art: update artifact schema type and clean up imports ([c195c27](https://github.com/flowcore-io/flowcore-sdk/commit/c195c27ca5cde6d529cbc62492e0daa848837b8d))
* **readme:** :memo: add documentation for retrieving specific artifacts by ID ([26a49a3](https://github.com/flowcore-io/flowcore-sdk/commit/26a49a363a4c490dbbb5b02199ccfc2738ccedc7))

## [1.25.0](https://github.com/flowcore-io/flowcore-sdk/compare/v1.24.4...v1.25.0) (2025-04-10)


### Features

* **ai-agent-coordinator:** :sparkles: add AI Agent Coordinator operations and conversation management commands ([fea2033](https://github.com/flowcore-io/flowcore-sdk/commit/fea203321efcd1a99191f93c987087484afae535))
* **ai-agent-coordinator:** :sparkles: add commands for managing conversation context and metadata ([68b003c](https://github.com/flowcore-io/flowcore-sdk/commit/68b003c651467b742e81a3106a3206bfd9b45e8e))
* **ai-agent-coordinator:** :sparkles: implement WebSocket client and conversation stream command ([63d9595](https://github.com/flowcore-io/flowcore-sdk/commit/63d95956622f30f36f731418c71384f9b2e00c9d))


### Bug Fixes

* **ai-agent-coordinator:** :art: clean up command class implementations and formatting ([875106a](https://github.com/flowcore-io/flowcore-sdk/commit/875106a38543dedc7ed6bd2c3dedc3a9b09dbe3a))
* **ai-agent-coordinator:** :art: enhance WebSocket command structure and improve error handling ([b7f9bff](https://github.com/flowcore-io/flowcore-sdk/commit/b7f9bffba95dc28f077d2565940b3f21b0ea4e55))
* **websocket-client:** :bug: simplify WebSocket open state handling ([6fe00ae](https://github.com/flowcore-io/flowcore-sdk/commit/6fe00ae5d07becc7d4d96cbc1fa5c02a0e76f06a))

## [1.24.4](https://github.com/flowcore-io/flowcore-sdk/compare/v1.24.3...v1.24.4) (2025-04-02)


### Bug Fixes

* **command:** :bug: remove debug logs for dedicated base URL retrieval ([bd81ec2](https://github.com/flowcore-io/flowcore-sdk/commit/bd81ec21528b22c33fb5b5ee996ec661eefec2db))

## [1.24.3](https://github.com/flowcore-io/flowcore-sdk/compare/v1.24.2...v1.24.3) (2025-04-02)


### Bug Fixes

* **commands:** :poop: add debug logs for dedicated base URL retrieval ([af97d4c](https://github.com/flowcore-io/flowcore-sdk/commit/af97d4c90c48f87a4be5154d1bc120d9e3559d7c))

## [1.24.2](https://github.com/flowcore-io/flowcore-sdk/compare/v1.24.1...v1.24.2) (2025-04-02)


### Bug Fixes

* **command:** :art: update getRequest method to include direct parameter ([dcb9ac9](https://github.com/flowcore-io/flowcore-sdk/commit/dcb9ac9a4a08935547d18df68c114dbdafbf0412))

## [1.24.1](https://github.com/flowcore-io/flowcore-sdk/compare/v1.24.0...v1.24.1) (2025-03-31)


### Bug Fixes

* add role list command ([9d7909e](https://github.com/flowcore-io/flowcore-sdk/commit/9d7909ea4cce70ca173715fb6ac5dd4dc799015c))
* add role list command ([c7f5695](https://github.com/flowcore-io/flowcore-sdk/commit/c7f56958426e86fc753742d3390dcd7225cbcc78))

## [1.24.0](https://github.com/flowcore-io/flowcore-sdk/compare/v1.23.0...v1.24.0) (2025-03-31)


### Features

* add iam role associations commands ([e7ea5b6](https://github.com/flowcore-io/flowcore-sdk/commit/e7ea5b615a9efa08acb71cfab4d2901ac810b5af))
* add iam role associations commands ([4760d8f](https://github.com/flowcore-io/flowcore-sdk/commit/4760d8f178b940c4e9054dececd9950e9b61f34e))

## [1.23.0](https://github.com/flowcore-io/flowcore-sdk/compare/v1.22.2...v1.23.0) (2025-03-27)


### Features

* remove deprecated commands ([4b49c13](https://github.com/flowcore-io/flowcore-sdk/commit/4b49c13737ff49cb9a384c15fe292a3efdb0c2b8))
* remove deprecated commands ([4b78d07](https://github.com/flowcore-io/flowcore-sdk/commit/4b78d078ff4d0587f3bbdc2100485b93595b76aa))

## [1.22.2](https://github.com/flowcore-io/flowcore-sdk/compare/v1.22.1...v1.22.2) (2025-03-27)


### Bug Fixes

* change datacore list command ([5b75ed9](https://github.com/flowcore-io/flowcore-sdk/commit/5b75ed9a11410404e585800d782951c3a96451f6))

## [1.22.1](https://github.com/flowcore-io/flowcore-sdk/compare/v1.22.0...v1.22.1) (2025-03-27)


### Bug Fixes

* **tenant:** :art: make configurationRepoCredentials required in tenant schema ([8fc755d](https://github.com/flowcore-io/flowcore-sdk/commit/8fc755dba5afccac58a034c14fb5881c4868a653))
* **tenant:** :art: remove unused TOptional type from tenant schema ([d757d09](https://github.com/flowcore-io/flowcore-sdk/commit/d757d09dd8eb211a4730822c04ea374463d0b347))

## [1.22.0](https://github.com/flowcore-io/flowcore-sdk/compare/v1.21.3...v1.22.0) (2025-03-27)


### Features

* **tenant:** :sparkles: add configurationRepoCredentials to tenant schema ([69e5c10](https://github.com/flowcore-io/flowcore-sdk/commit/69e5c10dd9d8b5a2b8f8f1ff36055cd280182142))


### Bug Fixes

* **tenant:** :art: make configurationRepoCredentials optional in tenant schema ([a9324fd](https://github.com/flowcore-io/flowcore-sdk/commit/a9324fd8ed381a77bfb79b889eaa69ed7950d13a))

## [1.21.3](https://github.com/flowcore-io/flowcore-sdk/compare/v1.21.2...v1.21.3) (2025-03-27)


### Bug Fixes

* add temp list datacore command ([5004bea](https://github.com/flowcore-io/flowcore-sdk/commit/5004beac0e194a063b6a61f261eb3c5298cf0de7))

## [1.21.2](https://github.com/flowcore-io/flowcore-sdk/compare/v1.21.1...v1.21.2) (2025-03-26)


### Bug Fixes

* ignore 403 from tenant fetch command ([c9c49df](https://github.com/flowcore-io/flowcore-sdk/commit/c9c49df3e61d0d93bb795d59e52b7202d65d805f))
* ignore 403 from tenant fetch command ([984f1da](https://github.com/flowcore-io/flowcore-sdk/commit/984f1da2ca75377ef590ca07fd46ea88b507f365))

## [1.21.1](https://github.com/flowcore-io/flowcore-sdk/compare/v1.21.0...v1.21.1) (2025-03-26)


### Bug Fixes

* change union literals to string (to make forward compatible) ([9b8c14d](https://github.com/flowcore-io/flowcore-sdk/commit/9b8c14d3b25485e2b3ca26a5fbdb86c35e2a493d))
* **event-type:** :bug: add tenant to EventListCommand ([7b7e989](https://github.com/flowcore-io/flowcore-sdk/commit/7b7e9898bab300d55261d53667f704193b373620))
* permissions should never return action.all (*) ([d28c20d](https://github.com/flowcore-io/flowcore-sdk/commit/d28c20d43f41db560c535fcb12c6e97ceeae2ec9))
* permissions should never return action.all (*) ([48190e2](https://github.com/flowcore-io/flowcore-sdk/commit/48190e29f703ae6b0eae087d9dcae5aea66c410e))

## [1.21.0](https://github.com/flowcore-io/flowcore-sdk/compare/v1.20.0...v1.21.0) (2025-03-24)


### Features

* add permissions list command ([8c0bb59](https://github.com/flowcore-io/flowcore-sdk/commit/8c0bb594d9110f69209047ad252bf5e7a1a1a483))
* add permissions list command ([66c4f75](https://github.com/flowcore-io/flowcore-sdk/commit/66c4f75033a42458c5b4db7403b69188fd46b8e3))
* rework dedicated tenant ([45e1887](https://github.com/flowcore-io/flowcore-sdk/commit/45e1887e4468db9ba18964ebac0cdf326e1763fa))


### Bug Fixes

* add explicit type for permission schema ([d541a83](https://github.com/flowcore-io/flowcore-sdk/commit/d541a8321a7c238df7ea29cc344e99d1f8a7ae44))
* fix eventtypeinfo command ([72e04e2](https://github.com/flowcore-io/flowcore-sdk/commit/72e04e2290913a10660dd4c872e5b9ec4c50067f))
* remove node-cache ([ddc409d](https://github.com/flowcore-io/flowcore-sdk/commit/ddc409d22100a12252968d8afdd5bf66a0eff28d))

## [1.20.0](https://github.com/flowcore-io/flowcore-sdk/compare/v1.19.1...v1.20.0) (2025-03-21)


### Features

* **command:** :sparkles: add support for dedicated URLs in command structure ([d80d56c](https://github.com/flowcore-io/flowcore-sdk/commit/d80d56cd4cea37e886315812fa85569d7ffa39f8))
* **commands:** :sparkles: add support for dedicated URLs in multiple command classes ([0d26cb5](https://github.com/flowcore-io/flowcore-sdk/commit/0d26cb5bad1bd9c75c186265dc09472cdc1c5493))


### Bug Fixes

* **flowcore-client:** :art: update import statement for Tenant type to use type-only import ([448580e](https://github.com/flowcore-io/flowcore-sdk/commit/448580ef38dc8130178ed2df55e2c976ea6740f0))
* **tests:** :bug: Fix memory leaks in NodeCache timers by adding close() method ([407d348](https://github.com/flowcore-io/flowcore-sdk/commit/407d348f2d9eaec79fa8cb15229224b13d562f90))

## [1.19.1](https://github.com/flowcore-io/flowcore-sdk/compare/v1.19.0...v1.19.1) (2025-03-17)


### Bug Fixes

* **security:** :art: update PATSchema to use optional description and add createdAt field ([389907f](https://github.com/flowcore-io/flowcore-sdk/commit/389907fec1e060a3cb99cc3231a6fe86696ff035))

## [1.19.0](https://github.com/flowcore-io/flowcore-sdk/compare/v1.18.0...v1.19.0) (2025-03-17)


### Features

* **security:** :sparkles: add commands for exchanging Personal Access Tokens (PAT) ([8b42470](https://github.com/flowcore-io/flowcore-sdk/commit/8b42470423d8904bd210e887f4377751f0b8981a))

## [1.18.0](https://github.com/flowcore-io/flowcore-sdk/compare/v1.17.0...v1.18.0) (2025-03-17)


### Features

* **security:** :sparkles: add commands for managing Personal Access Tokens (PAT) ([4c3760a](https://github.com/flowcore-io/flowcore-sdk/commit/4c3760aa880c8bbd793b64a9653080fa308b64e7))


### Bug Fixes

* **security:** :art: remove unused import for PAT and PATSchema ([4d281d6](https://github.com/flowcore-io/flowcore-sdk/commit/4d281d6bf75f122448f9d62aa395d95b96faf221))

## [1.17.0](https://github.com/flowcore-io/flowcore-sdk/compare/v1.16.0...v1.17.0) (2025-03-07)


### Features

* add tenant to dataCore schema and remove v0 schemas ([f710f14](https://github.com/flowcore-io/flowcore-sdk/commit/f710f1427f86b7730162e05f0935829ae139534d))
* add tenant to dataCore schema and remove v0 schemas ([91158d2](https://github.com/flowcore-io/flowcore-sdk/commit/91158d25cb5838072a8785051dbcc82d28a0aa26))


### Bug Fixes

* add tenant arg to fetch datacore ([92b5e29](https://github.com/flowcore-io/flowcore-sdk/commit/92b5e296031d728c90b1f965033ee090bd8e06f2))
* fix tests ([ea249d4](https://github.com/flowcore-io/flowcore-sdk/commit/ea249d4c3d1076df4f4cba521bf97316a57769aa))
* fix tests ([99ffaf8](https://github.com/flowcore-io/flowcore-sdk/commit/99ffaf859040d6f057c522a27f2d53d6963b1fd0))

## [1.16.0](https://github.com/flowcore-io/flowcore-sdk/compare/v1.15.0...v1.16.0) (2025-03-06)


### Features

* add custom command and bucket/event list commands ([ec37bc7](https://github.com/flowcore-io/flowcore-sdk/commit/ec37bc7125f85c03f3a5f3357d59e6fe11f145ae))
* add custom command and bucket/event list commands ([081c338](https://github.com/flowcore-io/flowcore-sdk/commit/081c3381db0a0b5d513fc9cc6fefce02fe071921))


### Bug Fixes

* **container-registry:** :bug: Update import statements for container registry commands ([802e15a](https://github.com/flowcore-io/flowcore-sdk/commit/802e15a05616b41da49032c579291940e9cd5057))
* fix imports ([e6cf6b9](https://github.com/flowcore-io/flowcore-sdk/commit/e6cf6b92596dbaad48938818e4d62180c508b401))

## [1.15.0](https://github.com/flowcore-io/flowcore-sdk/compare/v1.14.0...v1.15.0) (2025-03-05)


### Features

* **commands:** :sparkles: Add fetch first and last timebuckets command ([f134e59](https://github.com/flowcore-io/flowcore-sdk/commit/f134e59e274740c6f460681944200082ab8fc69a))

## [1.14.0](https://github.com/flowcore-io/flowcore-sdk/compare/v1.13.0...v1.14.0) (2025-03-05)


### Features

* **tenant:** :sparkles: Add tenant name to ID translation command ([7d16207](https://github.com/flowcore-io/flowcore-sdk/commit/7d1620762a5b99b9ae9cb9b25d07b9222fdd5e9f))


### Bug Fixes

* **tenant:** :art: Improve type definitions for tenant translate name to ID schema ([232c441](https://github.com/flowcore-io/flowcore-sdk/commit/232c4417b34b42130f093a10f0daf7657e011c32))

## [1.13.0](https://github.com/flowcore-io/flowcore-sdk/compare/v1.12.1...v1.13.0) (2025-03-05)


### Features

* change client error message to include response body ([67ee317](https://github.com/flowcore-io/flowcore-sdk/commit/67ee31700dc48022f98f403a984eae28a0648cc2))
* **commands:** :sparkles: Add waitfordelete and waitfortruncate to new delete/truncate commands ([3ffcf57](https://github.com/flowcore-io/flowcore-sdk/commit/3ffcf5748f641df185bf8dc6984b8b7fdd7509a8))
* **commands:** :sparkles: Delete/truncate request commands for datacore, flowtype and eventtype ([418708c](https://github.com/flowcore-io/flowcore-sdk/commit/418708c91e3a5893618f059648f540be01bae8cc))


### Bug Fixes

* export new commands ([84264cd](https://github.com/flowcore-io/flowcore-sdk/commit/84264cd136c1b03ab10a83e5f59b777193f927a4))
* force ([388db43](https://github.com/flowcore-io/flowcore-sdk/commit/388db43bd22bbe4ccd724f34ca1956bb8c42b192))

## [1.12.1](https://github.com/flowcore-io/flowcore-sdk/compare/v1.12.0...v1.12.1) (2025-03-03)


### Bug Fixes

* **tenant:** :recycle: Simplify tenant configuration schema ([4f1bbcb](https://github.com/flowcore-io/flowcore-sdk/commit/4f1bbcb80329148ef5d68726600a246eaee34de5))

## [1.12.0](https://github.com/flowcore-io/flowcore-sdk/compare/v1.11.10...v1.12.0) (2025-02-28)


### Features

* change tenant fetch command to use rest api ([81bb088](https://github.com/flowcore-io/flowcore-sdk/commit/81bb08869313ddb2b91ad7820a901d481f82f83c))


### Bug Fixes

* fix import ([e78844d](https://github.com/flowcore-io/flowcore-sdk/commit/e78844db2acb969d3800d319627ce2833502f606))
* fix typos in comments ([551e257](https://github.com/flowcore-io/flowcore-sdk/commit/551e25720926cb2b2b4f028f5a1b717c54eb8fdf))
* remove none from tenant dedicated status ([38a970a](https://github.com/flowcore-io/flowcore-sdk/commit/38a970ab10aa89d405eb71471330e358f0086b41))

## [1.11.10](https://github.com/flowcore-io/flowcore-sdk/compare/v1.11.9...v1.11.10) (2025-02-14)


### Bug Fixes

* allow api key in notification client ([62269e9](https://github.com/flowcore-io/flowcore-sdk/commit/62269e94e3fee0fcb7a38c30cd8a595982ea1af9))
* fix auth interface ([077b727](https://github.com/flowcore-io/flowcore-sdk/commit/077b727bb24234b58036cca6aba5aad5f7b310d0))
* rename url params ([395b47d](https://github.com/flowcore-io/flowcore-sdk/commit/395b47ddd57f2f79693eacb91fa14aeb5ba43332))

## [1.11.9](https://github.com/flowcore-io/flowcore-sdk/compare/v1.11.8...v1.11.9) (2025-02-14)


### Bug Fixes

* handle error response in tenant list ([0cbf9f5](https://github.com/flowcore-io/flowcore-sdk/commit/0cbf9f5c8d526c1d1ebe2d22624f02c603115130))

## [1.11.8](https://github.com/flowcore-io/flowcore-sdk/compare/v1.11.7...v1.11.8) (2025-02-13)


### Bug Fixes

* tiebucket input cursor is number ([67515dd](https://github.com/flowcore-io/flowcore-sdk/commit/67515dd731343b81c76512172572f5362e56535c))

## [1.11.7](https://github.com/flowcore-io/flowcore-sdk/compare/v1.11.6...v1.11.7) (2025-02-13)


### Bug Fixes

* next cursor in timebuckets is a number ([4cfb89f](https://github.com/flowcore-io/flowcore-sdk/commit/4cfb89f58bf69898df3e7dd9bbe2c28ff93078de))

## [1.11.6](https://github.com/flowcore-io/flowcore-sdk/compare/v1.11.5...v1.11.6) (2025-02-13)


### Bug Fixes

* limit invalid response to 1000 chars and add test ([93a8dfe](https://github.com/flowcore-io/flowcore-sdk/commit/93a8dfe75e68617e85c30d75c171a9713b8f5730))

## [1.11.5](https://github.com/flowcore-io/flowcore-sdk/compare/v1.11.4...v1.11.5) (2025-02-13)


### Bug Fixes

* add websocket import ([073aa8c](https://github.com/flowcore-io/flowcore-sdk/commit/073aa8ce2c7f1bd548bc762816f480f00f6ee126))
* output errors in invalid response exception ([c5c9c58](https://github.com/flowcore-io/flowcore-sdk/commit/c5c9c58841a2f91b995cf938293ab024fbc1118a))
* remove import ([4b76831](https://github.com/flowcore-io/flowcore-sdk/commit/4b7683191ecd7cab84e814ec1285e90f5b9ac320))

## [1.11.4](https://github.com/flowcore-io/flowcore-sdk/compare/v1.11.3...v1.11.4) (2025-02-12)


### Bug Fixes

* do not reconnect on 1005 ([4949d97](https://github.com/flowcore-io/flowcore-sdk/commit/4949d978c98412a5019a0cd6614d418cad10dc59))
* use code 1000 when manually disconnecting ([c83202d](https://github.com/flowcore-io/flowcore-sdk/commit/c83202d42e23aeb3d41cfc93ee131b21b2ba11f6))

## [1.11.3](https://github.com/flowcore-io/flowcore-sdk/compare/v1.11.2...v1.11.3) (2025-02-12)


### Bug Fixes

* add isopen and isconnecting to notification client ([fa90737](https://github.com/flowcore-io/flowcore-sdk/commit/fa907373c05a255889978190bea9a6e3750b18f9))
* add return types ([c51fbac](https://github.com/flowcore-io/flowcore-sdk/commit/c51fbac0d4fd1ac6208451837fb192afa3ffa6bb))

## [1.11.2](https://github.com/flowcore-io/flowcore-sdk/compare/v1.11.1...v1.11.2) (2025-02-12)


### Bug Fixes

* import node buffer ([6e6caa0](https://github.com/flowcore-io/flowcore-sdk/commit/6e6caa0707bb58987939e39898b32e574e7194f8))

## [1.11.1](https://github.com/flowcore-io/flowcore-sdk/compare/v1.11.0...v1.11.1) (2025-02-12)


### Bug Fixes

* fix import of rxjs ([3dcc724](https://github.com/flowcore-io/flowcore-sdk/commit/3dcc724d1ae1884441ba26b9c3abf5d24c67edd0))

## [1.11.0](https://github.com/flowcore-io/flowcore-sdk/compare/v1.10.3...v1.11.0) (2025-02-11)


### Features

* Add notification client with WebSocket support ([f573957](https://github.com/flowcore-io/flowcore-sdk/commit/f57395798baecfb4f5385820912c996e5bc7e641))
* Enhance NotificationClient with dynamic data fetching ([7398919](https://github.com/flowcore-io/flowcore-sdk/commit/739891977d862fedc06154ef4b936187f638fa34))
* Improve WebSocket compatibility and data parsing in NotificationClient ([b2867d3](https://github.com/flowcore-io/flowcore-sdk/commit/b2867d397ac3db2ca8894a738c3ef18ed1805775))


### Bug Fixes

* Improve tenant and connection handling in NotificationClient ([0fd04c2](https://github.com/flowcore-io/flowcore-sdk/commit/0fd04c22db8a585786bea1fed15a6cbbb3d8f265))

## [1.10.3](https://github.com/flowcore-io/flowcore-sdk/compare/v1.10.2...v1.10.3) (2025-02-07)

### Bug Fixes

- flowtype delete request
  ([66488ff](https://github.com/flowcore-io/flowcore-sdk/commit/66488ffccef62f6eefb0661c6166f3ff5bb6a82f))

## [1.10.2](https://github.com/flowcore-io/flowcore-sdk/compare/v1.10.1...v1.10.2) (2025-02-07)

### Bug Fixes

- add eventtype truncate command
  ([1f8d4b0](https://github.com/flowcore-io/flowcore-sdk/commit/1f8d4b0afa89e427b5835fa933208f6508d0c578))

## [1.10.1](https://github.com/flowcore-io/flowcore-sdk/compare/v1.10.0...v1.10.1) (2025-02-07)

### Bug Fixes

- disable retry for create resource commands
  ([c97f990](https://github.com/flowcore-io/flowcore-sdk/commit/c97f99017aaf6deef7ca431a61b5b4c322c3788f))

## [1.10.0](https://github.com/flowcore-io/flowcore-sdk/compare/v1.9.3...v1.10.0) (2025-02-03)

### Features

- add tests ([9590ea8](https://github.com/flowcore-io/flowcore-sdk/commit/9590ea8f95b23e219615c3219ae52c042925893f))

### Bug Fixes

- add explicit return
  ([5b30642](https://github.com/flowcore-io/flowcore-sdk/commit/5b3064238fd0c353c43ce9b7af5d42a434ff6e6f))
- add more tests
  ([814cb94](https://github.com/flowcore-io/flowcore-sdk/commit/814cb943df9cf5934530dfeec8db7167c4cc1273))

## [1.9.3](https://github.com/flowcore-io/flowcore-sdk/compare/v1.9.2...v1.9.3) (2025-02-03)

### Bug Fixes

- make description in update optional
  ([5b86c38](https://github.com/flowcore-io/flowcore-sdk/commit/5b86c387b4c1b414fe94c10a9c56d069dc772138))

## [1.9.2](https://github.com/flowcore-io/flowcore-sdk/compare/v1.9.1...v1.9.2) (2025-01-31)

### Bug Fixes

- fix event type model
  ([c5a2168](https://github.com/flowcore-io/flowcore-sdk/commit/c5a216896c1ab1d69fca9b2ef7a86de46a24f1cc))

## [1.9.1](https://github.com/flowcore-io/flowcore-sdk/compare/v1.9.0...v1.9.1) (2025-01-30)

### Bug Fixes

- add deleting and truncating
  ([d0333a2](https://github.com/flowcore-io/flowcore-sdk/commit/d0333a2ffe2a136b981a9e41b440df0c8bcd0be2))

## [1.9.0](https://github.com/flowcore-io/flowcore-sdk/compare/v1.8.0...v1.9.0) (2025-01-30)

### Features

- delete protected renamed to delete protection
  ([181a7ae](https://github.com/flowcore-io/flowcore-sdk/commit/181a7ae857b1ede5ada394ccd8ffd1385b733aa1))

## [1.8.0](https://github.com/flowcore-io/flowcore-sdk/compare/v1.7.0...v1.8.0) (2025-01-22)

### Features

- **data-core:** :sparkles: add isDeleting and isTruncating fields to DataCoreSchema and DataCoreV0Schema
  ([b9dd8b2](https://github.com/flowcore-io/flowcore-sdk/commit/b9dd8b2dfa8291cc420c7659b1b60a169297dc4b))

## [1.7.0](https://github.com/flowcore-io/flowcore-sdk/compare/v1.6.0...v1.7.0) (2025-01-12)

### Features

- added method to override and exported command error
  ([e78a053](https://github.com/flowcore-io/flowcore-sdk/commit/e78a0534283d483ecac1c6bcd35637d452240380))

## [1.6.0](https://github.com/flowcore-io/flowcore-sdk/compare/v1.5.0...v1.6.0) (2024-12-31)

### Features

- **exports:** :technologist: export parsed helper method
  ([4f781bc](https://github.com/flowcore-io/flowcore-sdk/commit/4f781bcf1ca0169f8b8b4361b201e2f38ea61d7c))

## [1.5.0](https://github.com/flowcore-io/flowcore-sdk/compare/v1.4.5...v1.5.0) (2024-12-19)

### Features

- add retry to client
  ([b202c56](https://github.com/flowcore-io/flowcore-sdk/commit/b202c5660f42a02bbd45db043d48713effe658a6))

### Bug Fixes

- update readme ([bf233bc](https://github.com/flowcore-io/flowcore-sdk/commit/bf233bc27b15892b5813c2121b7221d08c7b7d63))
- update readme ([3ffbe49](https://github.com/flowcore-io/flowcore-sdk/commit/3ffbe499e6014e64a8c420eead2763539cb5412c))
- use retryable status codes
  ([89a8919](https://github.com/flowcore-io/flowcore-sdk/commit/89a8919492c55614851779ff77ddc3f7fcde51e0))

## [1.4.5](https://github.com/flowcore-io/flowcore-sdk/compare/v1.4.4...v1.4.5) (2024-12-19)

### Bug Fixes

- expose flowcore event
  ([cd20a6c](https://github.com/flowcore-io/flowcore-sdk/commit/cd20a6c10591613f7813a52120395aa87311aba2))

## [1.4.4](https://github.com/flowcore-io/flowcore-sdk/compare/v1.4.3...v1.4.4) (2024-12-09)

### Bug Fixes

- choose files to include in publish
  ([9cc35a9](https://github.com/flowcore-io/flowcore-sdk/commit/9cc35a937f2a2342ece9319a1dc25407bfcab8df))

## [1.4.3](https://github.com/flowcore-io/flowcore-sdk/compare/v1.4.2...v1.4.3) (2024-12-09)

### Bug Fixes

- fix npm package url
  ([12e38d0](https://github.com/flowcore-io/flowcore-sdk/commit/12e38d07277a62e1bf8b8ce30cc88a02769a6ecd))

## [1.4.2](https://github.com/flowcore-io/flowcore-sdk/compare/v1.4.1...v1.4.2) (2024-12-09)

### Bug Fixes

- release npm ([e87287f](https://github.com/flowcore-io/flowcore-sdk/commit/e87287f5b7b47145733e7b1c8835a185e1f84f10))

## [1.4.1](https://github.com/flowcore-io/flowcore-sdk/compare/v1.4.0...v1.4.1) (2024-12-09)

### Bug Fixes

- release npm ([0f77599](https://github.com/flowcore-io/flowcore-sdk/commit/0f77599d6b476219b700e1beccf3e8e77a0caecd))

## [1.4.0](https://github.com/flowcore-io/flowcore-sdk/compare/v1.3.1...v1.4.0) (2024-12-09)

### Features

- release on npm also
  ([a53921d](https://github.com/flowcore-io/flowcore-sdk/commit/a53921d0e384ca6897f089af614692b841ff7087))

### Bug Fixes

- update deno.lock file
  ([b2e90bc](https://github.com/flowcore-io/flowcore-sdk/commit/b2e90bc0b0ee917764d0628277f0aa0e793b3da5))

## [1.3.1](https://github.com/flowcore-io/flowcore-sdk/compare/v1.3.0...v1.3.1) (2024-12-06)

### Bug Fixes

- add secret list and variable list
  ([75bf201](https://github.com/flowcore-io/flowcore-sdk/commit/75bf2013e8539aeb1f92ebcd5fdb96c197f6731e))
- add tenant list and api key list
  ([18cfb18](https://github.com/flowcore-io/flowcore-sdk/commit/18cfb18286342a3e51595d648b369cd7195def33))
- added more commands
  ([feef2ad](https://github.com/flowcore-io/flowcore-sdk/commit/feef2adc7be749f126c9d10a454dbc195e2198d6))
- change client options
  ([d4d7553](https://github.com/flowcore-io/flowcore-sdk/commit/d4d75532135c91c862cf46d407a3afea990a5cea))
- interface fix ([32cde1f](https://github.com/flowcore-io/flowcore-sdk/commit/32cde1f129cc0a94b3497ece0ac9da6431a56c96))

## [1.3.0](https://github.com/flowcore-io/flowcore-sdk/compare/v1.2.3...v1.3.0) (2024-12-05)

### Features

- refactor and new commands
  ([b3cb108](https://github.com/flowcore-io/flowcore-sdk/commit/b3cb1087f47d48c34571515aa690b6a995597f94))

### Bug Fixes

- fix typo ([9485cf7](https://github.com/flowcore-io/flowcore-sdk/commit/9485cf72072c74e31c2c08fcf1fa14d052299b84))
- lint fix ([e9da973](https://github.com/flowcore-io/flowcore-sdk/commit/e9da97398696d9f8294501dc7a5fadd5a20f92ff))

## [1.2.3](https://github.com/flowcore-io/flowcore-sdk/compare/v1.2.2...v1.2.3) (2024-12-02)

### Bug Fixes

- add tenant to event
  ([62d2cda](https://github.com/flowcore-io/flowcore-sdk/commit/62d2cda90ba8cfcbdefb69a8dff0050bc31802ab))

## [1.2.2](https://github.com/flowcore-io/flowcore-sdk/compare/v1.2.1...v1.2.2) (2024-12-02)

### Bug Fixes

- fix fetch events
  ([3817721](https://github.com/flowcore-io/flowcore-sdk/commit/3817721b697d1092acfdf6868861f9fe9770b6ba))

## [1.2.1](https://github.com/flowcore-io/flowcore-sdk/compare/v1.2.0...v1.2.1) (2024-12-02)

### Bug Fixes

- cursor is string
  ([b837899](https://github.com/flowcore-io/flowcore-sdk/commit/b8378992329a700d1673c4b2111ea4a2ac72e4ff))

## [1.2.0](https://github.com/flowcore-io/flowcore-sdk/compare/v1.1.0...v1.2.0) (2024-12-02)

### Features

- use v2 rest ([7ae42fa](https://github.com/flowcore-io/flowcore-sdk/commit/7ae42fae697385885986e1190385d571839473aa))

### Bug Fixes

- use event from contracts
  ([9d6e861](https://github.com/flowcore-io/flowcore-sdk/commit/9d6e8619d0bd53e954572cce80810f9699bc68df))

## [1.1.0](https://github.com/flowcore-io/flowcore-sdk/compare/v1.0.2...v1.1.0) (2024-11-08)

### Features

- api key options for client
  ([e132756](https://github.com/flowcore-io/flowcore-sdk/commit/e1327568d7d66adddce2344a1ffad8d5c7348514))

## [1.0.2](https://github.com/flowcore-io/flowcore-sdk/compare/v1.0.1...v1.0.2) (2024-11-07)

### Bug Fixes

- command set method
  ([0d74a68](https://github.com/flowcore-io/flowcore-sdk/commit/0d74a68c058c4671765abaac3788f74dd1c86c1d))

## [1.0.1](https://github.com/flowcore-io/flowcore-sdk/compare/v1.0.0...v1.0.1) (2024-11-07)

### Bug Fixes

- add readme ([9fbeff5](https://github.com/flowcore-io/flowcore-sdk/commit/9fbeff5e985234f398bd916df2ad3e9d1188aa21))
- and again ([fa56cd4](https://github.com/flowcore-io/flowcore-sdk/commit/fa56cd4830d13b05c2b4c6048b4447e6d380af8c))
- and again ([de86297](https://github.com/flowcore-io/flowcore-sdk/commit/de86297dccba09af1541468125749ff4f567f3a6))
- expose command class + add v2 events commands
  ([c3ac222](https://github.com/flowcore-io/flowcore-sdk/commit/c3ac222613ca82c6e8ba364ca6ffc67b356b6a3f))
- try again ([fa56cd4](https://github.com/flowcore-io/flowcore-sdk/commit/fa56cd4830d13b05c2b4c6048b4447e6d380af8c))
- try again ([816665f](https://github.com/flowcore-io/flowcore-sdk/commit/816665ff80632ffcfe1835ca3ada34d7c560b7f1))
- try monorepo ([fa56cd4](https://github.com/flowcore-io/flowcore-sdk/commit/fa56cd4830d13b05c2b4c6048b4447e6d380af8c))
- try monorepo ([fa56cd4](https://github.com/flowcore-io/flowcore-sdk/commit/fa56cd4830d13b05c2b4c6048b4447e6d380af8c))
- try monorepo ([849b01d](https://github.com/flowcore-io/flowcore-sdk/commit/849b01da4080e8c938653c6a5fdb32d9031a6439))
- update lock file
  ([178f15e](https://github.com/flowcore-io/flowcore-sdk/commit/178f15e3f62f5d775992a126e7b9d38b0a4278fc))
- update lock file
  ([fa56cd4](https://github.com/flowcore-io/flowcore-sdk/commit/fa56cd4830d13b05c2b4c6048b4447e6d380af8c))
- update lock file
  ([3291649](https://github.com/flowcore-io/flowcore-sdk/commit/3291649080e6e53543352e4b9969a35095ecc5c0))

## 1.0.0 (2024-10-25)

### Initial Release

- Initial release
