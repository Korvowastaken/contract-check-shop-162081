Round notes (app/logic.mjs, tests/logic.test.mjs; run `node --test tests/logic.test.mjs`, 8 pass)
- R1 fix: if the text names an order id that differs from the authoritative ticket order, hand off (reply + status open, no money). Before: refunded the ticket order.
- R8 fix: a definitive refusal (exceeds_remaining/refus/declin/4xx) now replies "could not refund ... no money moved" and sets the ticket solved (R11). Before: left open.
- Uncertain failures (timeout/5xx/attempts exhausted) still: honest "not confirmed" reply, ticket open, no retry on redelivery.
- Order comes from ticket.order_id first; payload order_id is a hint; payload vs ticket conflict -> hand-off.
- R5: related tickets on same order searched; unmerged refund-like one is a possible duplicate -> hand-off, no money.
- refund.settled: dedup by event_id and ticket; unmatched/contradictory -> no money, ticket open if matched.
- approval.decided inert (dedup by event_id); schedule.* handled; unknown kind rejected.
- Open: real payments_get / refund.settled field names unseen; no internal note tool; no order-level lock beyond per-ticket (payment service enforces remaining).
- Open: an order id in the text that is only a typo of the ticket's order also triggers hand-off (intentional, conservative).
