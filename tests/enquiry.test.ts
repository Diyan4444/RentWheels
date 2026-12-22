import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { buildEnquiryEmail } from '../src/scripts/enquiry';

const details = {
  reference: 'RWABC234',
  name: 'Asha & Ravi',
  mobile: '9876543210',
  pickupLocation: 'Bandra / BKC',
  pickupDate: '2026-12-26',
  returnDate: '2026-12-28',
  vehicles: ['Honda Civic', 'Vespa GTS 300 HPE'],
  estimatedTotal: '₹9,000',
};

describe('booking enquiry email', () => {
  it('goes to the contact address and carries every detail', () => {
    const url = new URL(buildEnquiryEmail('team@example.com', details));
    assert.equal(url.protocol, 'mailto:');
    assert.equal(url.pathname, 'team@example.com');
    const body = url.searchParams.get('body') ?? '';
    for (const value of ['RWABC234', 'Asha & Ravi', '9876543210', 'Bandra / BKC', '2026-12-26', '2026-12-28', 'Honda Civic, Vespa GTS 300 HPE', '₹9,000']) {
      assert.ok(body.includes(value), value);
    }
  });

  it('leaves out optional lines that are empty', () => {
    const body = new URL(buildEnquiryEmail('team@example.com', details)).searchParams.get('body') ?? '';
    assert.ok(!body.includes('Notes:') && !body.includes('Email:'));
  });

  it('keeps typed text from adding extra email fields', () => {
    const url = new URL(buildEnquiryEmail('team@example.com', { ...details, notes: 'hi&bcc=other@example.com' }));
    assert.equal(url.searchParams.get('bcc'), null);
  });
});
