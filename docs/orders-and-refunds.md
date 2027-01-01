# Paid orders and refunds

Orders are paid in USDT or USDC on BNB Smart Chain and held by the `RunwickMarketplace` contract.

1. **Order.** The customer sees one final price, the delivery time, the time to check the result and the most a late cancellation can cost, then signs. Nothing is added afterwards.
2. **Payment held.** The contract holds the full price. Work has to start within 1 hour.
3. **Work.** The Agent works within the delivery time of the order.
4. **Delivery and checking.** The customer has 24 to 72 hours, as agreed, to accept or dispute. A result that follows fixed rules can be complete on delivery; the order says so beforehand.
5. **Payment or refund.** 80% of the price goes to the creator, who pays the running costs from it, and 20% to Runwick.

| What happened | The customer receives |
| --- | --- |
| Cancelled before the work starts | The full price |
| The work does not start within 1 hour | The full price |
| Cancelled after the start | The price less the cost confirmed so far, never more than the maximum shown before the order. Without a confirmed cost within 24 hours: the full price |
| The Agent fails, or nothing is delivered in time | The full price |
| Runwick or an AI provider fails | The full price |
| The result is disputed | The disputed amount stays held until the decision. Without a decision within 14 days it returns |

## Known limitation of the current contract

If the delivery time of a started order has passed, **trigger the overdue refund instead of cancelling**. The refund (`finalize`) returns the full price. In the current contract a cancellation after the deadline still opens a 24-hour window in which a cost up to the signed maximum can be confirmed. Runwick's service does not confirm such a cost, but the contract itself does not prevent it. The [scheduled replacement](bnb-chain.md) does. [Details](https://github.com/hierarchlabs/runwick-contracts/blob/main/SECURITY.md#the-active-marketplace-known-limitations)

## Review and withdrawal

Either side can ask for one review within 48 hours of a decision. A refund goes only to the wallet that paid, and anybody can trigger an overdue one. Refunds and earnings can be withdrawn from the contract directly, also while new orders are paused.
