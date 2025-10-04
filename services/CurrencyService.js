// Minimal currency service: in a real app you'd call an external API.
// For this scaffold we'll include a simple fixed-rate map and a convert function.

const rates = {
  USD: 1,
  EUR: 1.1,
  GBP: 1.3,
};

async function convert(amount, from, to) {
  from = (from || 'USD').toUpperCase();
  to = (to || 'USD').toUpperCase();
  const fromRate = rates[from] || 1;
  const toRate = rates[to] || 1;
  // Convert to USD base then to target
  const usd = amount / fromRate;
  const converted = usd * toRate;
  return converted;
}

module.exports = { convert };
