Round notes (change: post every refund in #approvals, R13-R15)
- Added notifyRefund in app/logic.mjs: after the payment service accepts a refund, post ticket, order, amount, status to ctx.policy.parameters.refund_notification_channel via teamchat_post.
- Key teamchat:<order>:<ticket>; intent/sent state in notify:<ticket>; resend of the ticket retries an unsent post.
- Post failure never touches refund or reply; ticket set open (R15) on resend retry failure.
- Settlement of a matched refund also posts if not yet sent (dedup by same key).
- Uncertain/refused refunds are not posted. Not backfilled for old refunds.
- Open: real refund.settled fields unseen; no internal note tool.
