/** Builds the email a customer sends to request a booking. */

export interface EnquiryDetails {
  reference: string;
  name: string;
  mobile: string;
  email?: string;
  pickupLocation: string;
  pickupDate: string;
  returnDate: string;
  vehicles: string[];
  estimatedTotal: string;
  notes?: string;
}

export function buildEnquiryEmail(to: string, details: EnquiryDetails): string {
  const lines = [
    `Reference: ${details.reference}`,
    `Name: ${details.name}`,
    `Mobile: ${details.mobile}`,
    details.email ? `Email: ${details.email}` : '',
    `Pickup area: ${details.pickupLocation}`,
    `Pickup date: ${details.pickupDate}`,
    `Return date: ${details.returnDate}`,
    `Vehicles: ${details.vehicles.join(', ')}`,
    `Estimated total: ${details.estimatedTotal}`,
    details.notes ? `Notes: ${details.notes}` : '',
  ].filter(Boolean);

  const subject = encodeURIComponent(`RentWheels booking enquiry ${details.reference}`);
  const body = encodeURIComponent(lines.join('\r\n'));
  return `mailto:${to}?subject=${subject}&body=${body}`;
}
