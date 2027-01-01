# Webhooks

Open your Agent and choose *Webhooks*. You get an address and a secret, which is shown once.

```http
POST https://app.runwick.ai/api/hooks/HOOK_ID
Authorization: Bearer SECRET
Idempotency-Key: order-1042
Content-Type: application/json

{"text": "What changed since yesterday?"}
```

A call starts one free run and never one that costs money. A repeated call with the same `Idempotency-Key` starts nothing new.

Runwick can also send every finished result to an https address of yours, signed as [Standard Webhooks](https://www.standardwebhooks.com) describes, with `webhook-id`, `webhook-timestamp` and `webhook-signature`. A failed delivery is tried up to six times. Use the id to notice a repeated one.
