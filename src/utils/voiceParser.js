export function parseTranscriptToJob(transcript, nextNumber) {
  const text = (transcript || '').trim();
  const lower = text.toLowerCase();

  let category = 'General Service';
  let appliance = 'Service Unit';
  let icon = 'build';

  if (lower.includes('ac') || lower.includes('cooling') || lower.includes('gas')) {
    category = 'AC Repair';
    appliance = lower.includes('window') ? 'Window AC' : 'Split AC';
    icon = 'ac_unit';
  } else if (lower.includes('wash') || lower.includes('machine') || lower.includes('drum')) {
    category = 'Appliance Repair';
    appliance = 'Washing Machine';
    icon = 'local_laundry_service';
  } else if (lower.includes('pipe') || lower.includes('sink') || lower.includes('tap') || lower.includes('ro') || lower.includes('plumb')) {
    category = 'Plumbing';
    appliance = lower.includes('ro') ? 'RO Purifier' : 'Plumbing Fitting';
    icon = 'plumbing';
  } else if (lower.includes('mcb') || lower.includes('wire') || lower.includes('switch') || lower.includes('fan')) {
    category = 'Electrical';
    appliance = 'Electrical Board';
    icon = 'bolt';
  } else if (lower.includes('cctv') || lower.includes('cam')) {
    category = 'CCTV & Security';
    appliance = 'CCTV System';
    icon = 'videocam';
  }

  const totalMatch = text.match(/total\s*(?:rs\.?|₹)?\s*(\d[\d,]*)/i) || text.match(/(?:₹|rs\.?)\s*(\d[\d,]*)/i);
  const advanceMatch = text.match(/advance\s*(?:rs\.?|₹)?\s*(\d[\d,]*)/i) || text.match(/paid\s*(?:rs\.?|₹)?\s*(\d[\d,]*)/i);

  const totalAmount = totalMatch ? Number(totalMatch[1].replace(/,/g, '')) : 1500;
  const advancePaid = advanceMatch ? Math.min(Number(advanceMatch[1].replace(/,/g, '')), totalAmount) : 0;
  const paymentMode = lower.includes('cash') ? 'Cash' : 'UPI';

  const nameMatch = text.match(/(?:customer|for|client|naam)\s+([A-Z][a-z]+(?:\s+[A-Z][a-z]+)?)/);
  const customerName = nameMatch ? nameMatch[1] : '';

  const parts = [];
  if (lower.includes('copper pipe')) {
    parts.push({ name: 'Copper Pipe', qty: '3 ft', detail: 'Gas line replacement', cost: 0 });
  } else if (lower.includes('filter')) {
    parts.push({ name: 'RO Filter Cartridge', qty: '1', detail: 'Sediment + Carbon', cost: 0 });
  } else if (lower.includes('mcb')) {
    parts.push({ name: 'MCB Breaker', qty: '1', detail: '32A single pole', cost: 0 });
  }

  const now = new Date();
  const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  const dateLabel = `${now.getDate()} ${months[now.getMonth()]}`;
  const fullDate = `${dateLabel} ${now.getFullYear()}`;
  const timeLabel = now.toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' });

  const id = `BK-${nextNumber}`;
  const invoiceId = `INV-${nextNumber}`;

  return {
    id,
    invoiceId,
    customerName,
    customerPhone: '',
    customerAddress: '',
    category,
    appliance,
    icon,
    shortSummary: `${appliance} Service`,
    dateLabel,
    fullDate,
    timeLabel,
    complaint: lower.includes('leak') ? 'Leakage reported' : lower.includes('cool') ? 'Not cooling' : 'Service requested',
    diagnosis: lower.includes('gas') ? 'Gas leakage' : 'Inspection completed',
    workPerformed: text || 'Standard inspection and servicing completed.',
    parts,
    serviceCharge: totalAmount,
    totalAmount,
    advancePaid,
    paymentMode,
    status: 'draft',
    warrantyStart: fullDate,
    warrantyEnd: '',
    warrantyDuration: '',
    photos: [],
    technician: 'Ramesh Kumar',
  };
}

export function formatINR(amount) {
  const num = Number(amount) || 0;
  return '₹' + num.toLocaleString('en-IN');
}
