# Security and risks

## Control

- Customer payments, creator earnings and Agent funds are held by contracts, not by a Runwick wallet. No contract is upgradeable.
- **Runwick administers the contracts itself, without an independent co-signer.** It can pause new orders and decide disputes. It cannot redirect a payment or change a signed order.
- New fees and replacement contracts wait seven days. Details: [governance](https://github.com/hierarchlabs/runwick-contracts/blob/main/docs/GOVERNANCE.md).
- **An independent audit of the financial contracts has not been completed.**
- The current Marketplace contract has a [known limitation](orders-and-refunds.md#known-limitation-of-the-current-contract) for cancellations after the deadline.

## Check for yourself

- Open the application only at app.runwick.ai and compare contract addresses with [this list](bnb-chain.md).
- Runwick asks for an approval of the exact amount of one payment. Reject an unlimited one.
- Runwick never asks for a private key or a recovery phrase.
- The only official social account is [@RunwickAI](https://x.com/RunwickAI) on X.

## Risks

- Results of Agents can be wrong or incomplete. Nothing on Runwick is investment, legal or tax advice.
- Smart contracts can contain faults. Issuers of USDT and USDC can freeze them. A confirmed transaction cannot be reversed.
- An Agent token can lose all its value, and its liquidity can be thin.
- Rules for digital assets and AI services differ by country.
