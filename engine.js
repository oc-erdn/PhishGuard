// Offline heuristics only: never requests the submitted URL.
export function analyzeURL(raw) {
  if (typeof raw !== 'string' || !raw.trim() || raw.length > 4096) throw new Error('Enter a URL of 1–4096 characters.');
  const input = raw.trim();
  if (!/^https?:\/\//i.test(input)) throw new Error('Include http:// or https:// at the beginning.');
  let url;
  try { url = new URL(input); } catch { throw new Error('This URL is not valid.'); }
  if (!['http:', 'https:'].includes(url.protocol) || !url.hostname) throw new Error('Only HTTP and HTTPS URLs are supported.');
  const host = url.hostname.toLowerCase().replace(/\.$/, '');
  const ip = /^\d+\.\d+\.\d+\.\d+$/.test(host) || host.startsWith('[');
  const rules = [
    ['Unencrypted scheme', url.protocol === 'http:', 20, 'HTTP does not provide encrypted transport. HTTPS alone does not prove legitimacy.'],
    ['Embedded credentials', !!(url.username || url.password), 30, 'User information before @ can disguise the actual destination.'],
    ['IP address host', ip, 20, 'An IP address is used instead of a domain name. Legitimate services can also use IPs.'],
    ['Punycode hostname', host.split('.').some(s => s.startsWith('xn--')), 20, 'Internationalized names may be legitimate, but lookalike characters deserve attention.'],
    ['Many hostname labels', !ip && host.split('.').length > 4, 10, 'A deeply nested hostname can obscure the registered domain.'],
    ['Account-related words', /(?:login|verify|password|secure|account|reset|wallet|signin)/i.test(host + url.pathname), 10, 'Account-related terms are common in both legitimate and deceptive links.'],
    ['Long URL', input.length > 120, 10, 'Long links may obscure important details.'],
    ['Unusual port', !!url.port, 10, 'A non-default port warrants additional context.'],
    ['URL shortener', ['bit.ly','tinyurl.com','t.co','is.gd','ow.ly'].includes(host), 15, 'The final destination is hidden. This tool does not expand links.'],
    ['Ambiguous input', /[\\\s\u0000-\u001f\u007f]/u.test(input), 15, 'Whitespace, backslashes or control characters can cause parsing differences.']
  ];
  const checks = rules.map(([name, flagged, weight, detail]) => ({name, flagged, weight, detail}));
  const score = Math.min(100, checks.reduce((sum, r) => sum + (r.flagged ? r.weight : 0), 0));
  return {host, scheme: url.protocol.slice(0,-1), score, level: score >= 50 ? 'Many warning signs' : score >= 20 ? 'Some warning signs' : 'Few warning signs', checks};
}
