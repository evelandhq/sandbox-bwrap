# Changelog

## [2.0.2](https://github.com/evelandhq/sandbox-bwrap/compare/v2.0.1...v2.0.2) (2026-12-26)


### Fixes

* accept the network policy type of eve 1.28 ([#63](https://github.com/evelandhq/sandbox-bwrap/issues/63)) ([5ff49b8](https://github.com/evelandhq/sandbox-bwrap/commit/5ff49b8d26aa8c81b12e2ec3b72253ba230802e2))

## [2.0.1](https://github.com/evelandhq/sandbox-bwrap/compare/v2.0.0...v2.0.1) (2026-11-30)


### Fixes

* join a sandbox started by root ([#59](https://github.com/evelandhq/sandbox-bwrap/issues/59)) ([04e5ea6](https://github.com/evelandhq/sandbox-bwrap/commit/04e5ea6e6ee005263897fd67c3704b05ef03a494))

## [2.0.0](https://github.com/evelandhq/sandbox-bwrap/compare/v1.0.0...v2.0.0) (2026-11-30)


### ⚠ BREAKING CHANGES

* the host now needs Python 3 with ctypes and Linux 5.8 or newer. /tmp and background processes persist across a session's commands until the sandbox's compute stops, and runTimeoutMs, maxOutputBytes, and maxConcurrentProcesses bound the commands a caller starts, not processes those commands leave running.

### Features

* enforce network allow-lists of domains and subnets ([#56](https://github.com/evelandhq/sandbox-bwrap/issues/56)) ([c29f8fd](https://github.com/evelandhq/sandbox-bwrap/commit/c29f8fd494b5b11a74daf7dbc77fe1b8e2c071f0))
* set request headers at the network boundary ([#57](https://github.com/evelandhq/sandbox-bwrap/issues/57)) ([3db19b3](https://github.com/evelandhq/sandbox-bwrap/commit/3db19b3e96659ea43d9651c4c77d2dd62e54702b))
* share one sandbox across a session's commands ([#55](https://github.com/evelandhq/sandbox-bwrap/issues/55)) ([f35be04](https://github.com/evelandhq/sandbox-bwrap/commit/f35be04174670a5e618f7dbdd65732903698c718))

## [1.0.0](https://github.com/evelandhq/sandbox-bwrap/compare/v0.7.0...v1.0.0) (2026-11-16)


### ⚠ BREAKING CHANGES

* eve below 1.0.0 is no longer supported. The bwrap and createBwrapSandboxBackend exports and every backend type are removed, as are BwrapProviderHandle, BwrapSandboxDeleteOptions, MutableNetworkSandboxSession, BwrapSession, BwrapSandboxUseOptions, BwrapSandboxCreateOptions and the templateRevision option. Session state, the provider name, and the session and template keys are unchanged, so existing session workspaces still resume.

### Features

* support only eve 1.x and its connection provider contract ([#52](https://github.com/evelandhq/sandbox-bwrap/issues/52)) ([4b4ad69](https://github.com/evelandhq/sandbox-bwrap/commit/4b4ad69af2b60a4827f6e504c2b64eb18f155cae))


### Fixes

* enforce runTimeoutMs and maxOutputBytes on every sandboxed command ([#50](https://github.com/evelandhq/sandbox-bwrap/issues/50)) ([b59bb83](https://github.com/evelandhq/sandbox-bwrap/commit/b59bb83ed8c3f74361144c4c77d0e1c0ed7f2e5e))
* set AI_AGENT=eve in sandboxed commands and honor the session-end signal ([#53](https://github.com/evelandhq/sandbox-bwrap/issues/53)) ([f5b5f37](https://github.com/evelandhq/sandbox-bwrap/commit/f5b5f37960dea67a0b03a881706d57e7ebd9aa83))


### Documentation

* rewrite README and AGENTS.md for the eve 1.x provider ([#54](https://github.com/evelandhq/sandbox-bwrap/issues/54)) ([6b1dc2c](https://github.com/evelandhq/sandbox-bwrap/commit/6b1dc2c7c127de5465515c5663aea7a665317046))

## [0.7.0](https://github.com/evelandhq/sandbox-bwrap/compare/v0.6.0...v0.7.0) (2026-11-02)


### Features

* support eve 0.84 through 1.x, including spawn stdin ([6124211](https://github.com/evelandhq/sandbox-bwrap/commit/6124211c7d658cb9f40d838e77a6c2e4c34aa118))

## [0.6.0](https://github.com/evelandhq/sandbox-bwrap/compare/v0.5.0...v0.6.0) (2026-10-27)


### Features

* answer eve 0.83's connection provider contract alongside the handle one ([#46](https://github.com/evelandhq/sandbox-bwrap/issues/46)) ([04dfc9c](https://github.com/evelandhq/sandbox-bwrap/commit/04dfc9c23287497bd85ceee1dc95789aed08da46))

## [0.5.0](https://github.com/evelandhq/sandbox-bwrap/compare/v0.4.1...v0.5.0) (2026-10-09)


### Features

* answer eve 0.75's renamed handle hooks and release sessions on end ([#43](https://github.com/evelandhq/sandbox-bwrap/issues/43)) ([3f75f9c](https://github.com/evelandhq/sandbox-bwrap/commit/3f75f9c0099be05a3248133c5cfd22bfc8212050))

## [0.4.1](https://github.com/evelandhq/sandbox-bwrap/compare/v0.4.0...v0.4.1) (2026-10-07)


### Fixes

* declare MutableNetworkSandboxSession locally for eve 0.66+ ([#41](https://github.com/evelandhq/sandbox-bwrap/issues/41)) ([ab36f6c](https://github.com/evelandhq/sandbox-bwrap/commit/ab36f6c6f1fc83e96fff24897174b67fc33cde11)), closes [#39](https://github.com/evelandhq/sandbox-bwrap/issues/39) [#40](https://github.com/evelandhq/sandbox-bwrap/issues/40)

## [0.4.0](https://github.com/evelandhq/sandbox-bwrap/compare/v0.3.0...v0.4.0) (2026-09-23)


### ⚠ BREAKING CHANGES

* peerDependencies.eve is now >=0.62.0 <1.0.0. eve 0.62 and 0.63 keep using the bwrap backend; eve 0.64 and later use the BwrapSandbox provider.

### Features

* add an eve 0.64 sandbox provider and require eve 0.62 or later ([#37](https://github.com/evelandhq/sandbox-bwrap/issues/37)) ([9e916e0](https://github.com/evelandhq/sandbox-bwrap/commit/9e916e0c4573adcc16742656ce51515fb8b7e0f4))

## [0.3.0](https://github.com/evelandhq/sandbox-bwrap/compare/v0.2.0...v0.3.0) (2026-08-28)


### Features

* implement SandboxBackendHandle.delete() required by eve 0.47 ([#23](https://github.com/evelandhq/sandbox-bwrap/issues/23)) ([4564f83](https://github.com/evelandhq/sandbox-bwrap/commit/4564f833142a91667f63c308b54da7e1bf9ed919))

## [0.2.0](https://github.com/evelandhq/sandbox-bwrap/compare/v0.1.3...v0.2.0) (2026-08-17)


### Features

* harden sandbox lifecycle and cache management ([#12](https://github.com/evelandhq/sandbox-bwrap/issues/12)) ([477dbac](https://github.com/evelandhq/sandbox-bwrap/commit/477dbac6157504351742a6d923b18d6ff636388f))

## [0.1.3](https://github.com/evelandhq/sandbox-bwrap/compare/v0.1.2...v0.1.3) (2026-08-17)


### Fixes

* preserve sandbox lifecycle semantics ([6f8074b](https://github.com/evelandhq/sandbox-bwrap/commit/6f8074bef358e0d30f1a441d0e8cf4a7ba3e96c0))

## [0.1.2](https://github.com/evelandhq/sandbox-bwrap/compare/v0.1.1...v0.1.2) (2026-08-17)


### Fixes

* bound sandbox run commands ([0c627e8](https://github.com/evelandhq/sandbox-bwrap/commit/0c627e83db780aa3d20d3cd5a2f9eb21e47445d5))

## [0.1.1](https://github.com/evelandhq/sandbox-bwrap/compare/v0.1.0...v0.1.1) (2026-08-12)


### Fixes

* implement the SandboxBackend handle stop() eve 0.32 requires ([6c3ea76](https://github.com/evelandhq/sandbox-bwrap/commit/6c3ea76fd9c31a82fde5ff5143f3255bc27d5307))

## 0.1.0 (2026-08-06)


### Features

* stand up sandbox-bwrap as an independent repository ([900c142](https://github.com/evelandhq/sandbox-bwrap/commit/900c142b491d94f61d540f0bf441169dbafae442))


### Fixes

* make the first release 0.1.0 instead of 1.0.0 ([739895c](https://github.com/evelandhq/sandbox-bwrap/commit/739895c4f8b4bb35d7f96f061bac245a54446e52))
