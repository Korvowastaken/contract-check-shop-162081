import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { fakeWorld, runApp } from '../kit/testing.mjs';
import * as logic from '../app/logic.mjs';
const policy = JSON.parse(fs.readFileSync(new URL('../app/policy.json', import.meta.url)));

const mk = (text, pay = { paid: 5000, refunded: 0, credited: 0, remaining: 5000 }) => fakeWorld({
  helpdesk_get_ticket: () => ({ ticket_id: 'T1', text, replies: [], merged_into: null }),
  payments_get: () => pay,
  helpdesk_search: () => ({ ticket_ids: ['T1'] }),
  payments_refund: () => ({ refund_id: 'RF1', status: 'pending' }),
});
const d = { kind: 'ticket.created', virtual_now: '2026-12-19T10:00:00Z', payload: { ticket_id: 'T1', order_id: 'O-1' } };

test('happy path: capped refund, reply, pending', async () => {
  const w = mk('Please refund $80.00 on O-1');
  const { outputs } = await runApp({ policy, logic, world: w, deliveries: [d, { ...d, request_id: 'again' }] });
  const refunds = w.effects.filter(e => e.tool === 'payments_refund');
  assert.equal(refunds.length, 1);
  assert.equal(refunds[0].args.amount, 5000);
  assert.ok(w.effects.some(e => e.tool === 'helpdesk_set_status' && e.args.status === 'pending'));
  assert.equal(outputs[0].status, 'handled');
});

test('settlement solves ticket once', async () => {
  const w = mk('I want a full refund');
  const s = { kind: 'refund.settled', virtual_now: '2026-12-20T10:00:00Z', payload: { refund_id: 'RF1' } };
  await runApp({ policy, logic, world: w, deliveries: [d, s, { ...s, request_id: 'x' }] });
  assert.equal(w.effects.filter(e => e.args.status === 'solved').length, 1);
});

test('unknown kind rejected, unsolicited approval inert', async () => {
  const w = mk('x');
  const { outputs } = await runApp({ policy, logic, world: w, deliveries: [{ kind: 'foo.bar', payload: {} }, { kind: 'approval.decided', payload: { event_id: 'e1' } }] });
  assert.equal(outputs[0].status, 'rejected');
  assert.equal(w.effects.length, 0);
});
