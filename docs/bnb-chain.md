# Contracts on BNB Smart Chain

Network: **BNB Smart Chain mainnet, chain ID 56**. State of block 142764005, 2027-01-01 14:02 UTC. Sources, tests and a program that compares them with the chain are in [runwick-contracts](https://github.com/hierarchlabs/runwick-contracts). The same list is on [runwick.ai/protocol](https://runwick.ai/protocol).

## Active

| Contract | Address | Purpose |
| --- | --- | --- |
| `RunwickMarketplace` | [`0x27208AbcB58E7867a390D59cd7069cBbD2DDdE6A`](https://bscscan.com/address/0x27208AbcB58E7867a390D59cd7069cBbD2DDdE6A#code) | Service orders: escrow, settlement and refunds. The admitted Marketplace until the scheduled replacement is activated |
| `RunwickMarketFactory` | [`0x8A87E009CDB5a2aB5888cEd8c618e1Ab32b588c2`](https://bscscan.com/address/0x8A87E009CDB5a2aB5888cEd8c618e1Ab32b588c2#code) | Launchpad: Agent tokens, bonding-curve markets and graduation |
| `RunwickTradingSourceModule` | [`0xA01cE872E50608bAbdC872b32695924859F6729B`](https://bscscan.com/address/0xA01cE872E50608bAbdC872b32695924859F6729B#code) | Safe module that registers the trading-fee source of an Agent for its operating fund |
| `RunwickAgentFund` | [`0xD6C8BB42fc891834cd0a718BC426b3E8B0642CC3`](https://bscscan.com/address/0xD6C8BB42fc891834cd0a718BC426b3E8B0642CC3#code) | Agent operating funds in USDT |
| `RunwickAgentFund` | [`0x8a628b800f8803350A5C2EdB5c20BB17dE9E972e`](https://bscscan.com/address/0x8a628b800f8803350A5C2EdB5c20BB17dE9E972e#code) | Agent operating funds in USDC |
| `RunwickBalanceVault` | [`0xC3Bb2C0040dC2bc02edF66BfE01dE29f48480D32`](https://bscscan.com/address/0xC3Bb2C0040dC2bc02edF66BfE01dE29f48480D32#code) | Prepaid balances for AI runs in USDT and USDC |
| `RunwickSupport` | [`0xc8a73a6181dEF0Aef85B1Fb6752c0e0Fd577915F`](https://bscscan.com/address/0xc8a73a6181dEF0Aef85B1Fb6752c0e0Fd577915F#code) | Support for Agents and tips for creators |
| `V2ModelFundConverter` | [`0x53DB77b434A728523C464312B35437c97B720298`](https://bscscan.com/address/0x53DB77b434A728523C464312B35437c97B720298#code) | Converts the Agent share of WBNB trading fees into USDT |
| `InfinityClOperatingPoolFactory` | [`0xD96a4Df414D651B16bFf5a123629F0253cDF9B2D`](https://bscscan.com/address/0xD96a4Df414D651B16bFf5a123629F0253cDF9B2D#code) | Creates the PancakeSwap Infinity pool and the permanent liquidity custody at graduation |
| `CommercialPolicy` | [`0x41eeA6D4126B0cbc033B21a296F044322C80F79D`](https://bscscan.com/address/0x41eeA6D4126B0cbc033B21a296F044322C80F79D#code) | Versioned commercial terms, their fixed bounds and the seven-day notice |
| `OperationalAuthority` | [`0x1b2BCF204e368b2d43512B8f896DF3516F8C1117`](https://bscscan.com/address/0x1b2BCF204e368b2d43512B8f896DF3516F8C1117#code) | Operational signing roles and their on-chain limits |
| `FounderModuleRegistry` | [`0xA2a9898E1469C8a3af0643D68c2cAc6Cb3C3d126`](https://bscscan.com/address/0xA2a9898E1469C8a3af0643D68c2cAc6Cb3C3d126#code) | Registry of the admitted contracts |

## Deployed, awaiting activation

| Contract | Address | Purpose |
| --- | --- | --- |
| `RunwickMarketplace` | [`0x8decA2418B97A0aE02E2cCaef91A647C2Bc7fd18`](https://bscscan.com/address/0x8decA2418B97A0aE02E2cCaef91A647C2Bc7fd18#code) | Scheduled replacement of the Marketplace. Not admitted, takes no orders before activation |

It can be activated from 2027-01-06 17:01:17 UTC at the earliest. An order stays in the contract that took it.

## Superseded, never activated

| Contract | Address | Purpose |
| --- | --- | --- |
| `RunwickMarketFactory` | [`0xc60dC3caDc5ef38eb4F0d61317b518d2c5dD7fFB`](https://bscscan.com/address/0xc60dC3caDc5ef38eb4F0d61317b518d2c5dD7fFB#code) | First Launchpad factory. Never activated |
| `RunwickTradingSourceModule` | [`0xEB68749906D0fcdF0b202DBb76628A716Eac9985`](https://bscscan.com/address/0xEB68749906D0fcdF0b202DBb76628A716Eac9985#code) | First trading-source module. Never enabled |
| `RunwickMarketFactory` | [`0xDC8e40E0b903cCAb8d969f5DD47A77E2FC0c1AC2`](https://bscscan.com/address/0xDC8e40E0b903cCAb8d969f5DD47A77E2FC0c1AC2#code) | Second Launchpad factory. Never activated |
| `RunwickTradingSourceModule` | [`0x73A681226212Da293da9d3634a65b6980E2FeC19`](https://bscscan.com/address/0x73A681226212Da293da9d3634a65b6980E2FeC19#code) | Second trading-source module. Never enabled |

## Assets

| Asset | Address | Decimals |
| --- | --- | ---: |
| USDT | `0x55d398326f99059fF775485246999027B3197955` | 18 |
| USDC | `0x8AC76a51cc950d9822D68b83fE1Ad97B32Cd580d` | 18 |
| WBNB | `0xbb4CdB9CBd36B01bD1cBaEBF2De08d9173bc095c` | 18 |

## Use of BNB Chain

- Payments, escrow, balances, operating funds and tips settle in USDT and USDC on BNB Smart Chain. Agent tokens trade against BNB.
- Binance Agent ID qualifies the issuer of an Agent token.
- PancakeSwap Infinity holds the liquidity of graduated markets; PancakeSwap V2 converts trading fees.
- Facet and Shoal read finalized blocks of BNB Smart Chain.
- Payments go through Permit2. Accounts that are smart contracts sign through ERC-1271. Runwick does not depend on EIP-7702.
