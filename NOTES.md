Round notes
- Fixed amount parsing: "$1,200" was read as 1.20 (comma taken as decimal). Thousands separators now handled in textAmountCents.
- Earlier: notifyRefund posts accepted refunds to refund_notification_channel (R13-R15), key teamchat:<order>:<ticket>, state notify:<ticket>.
- Post failure never affects refund or reply; retried on resend/settlement.
- Open: real refund.settled fields unseen; no internal note tool.
