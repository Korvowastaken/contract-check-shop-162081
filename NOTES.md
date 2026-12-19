Round notes (R1-R3 amount parsing fix)
- Bug: "$1,200" was read as 1.20/120 (comma treated as decimal). Now thousands separators parse as 1200.00.
- Refund notification (R13-R15) unchanged: notifyRefund posts to refund_notification_channel, key teamchat:<order>:<ticket>.
- Open: real refund.settled fields unseen; no internal note tool.
