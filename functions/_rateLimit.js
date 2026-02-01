const requests = new Map();

export function rateLimit(ip, limit = 10) {
  const now = Date.now();
  const windowMs = 60 * 1000;

  const data = requests.get(ip) || { count: 0, time: now };

  if (now - data.time > windowMs) {
    data.count = 1;
    data.time = now;
  } else {
    data.count++;
  }

  requests.set(ip, data);
  return data.count <= limit;
}
