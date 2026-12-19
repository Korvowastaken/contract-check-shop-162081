Round notes (change: post every refund in #approvals, R13-R15)
- Fixed amount parsing in textAmountCents: "$1,200" was read as 1.20 (thousands separator). Now commas followed by 3 digits are thousands.
- notifyRefund (app/logic.mjs) posts ticket, order, amount, status to refund_notification_channel after acceptance; key teamchat:<order>:<ticket>, state notify:<ticket>.
- Post failure never touches refund or reply; settlement also posts if not yet sent.
- Uncertain/refused refunds not posted. Not backfilled.
- Open: real refund.settled fields unseen; no internal note tool.
