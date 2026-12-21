export async function handler(event) {
  const headers = event.headers || {};

  const ip =
    headers['x-nf-client-connection-ip'] ||
    (headers['x-forwarded-for'] || '').split(',')[0].trim() ||
    'unknown';

  let geoText = 'unknown';
  try {
    if (headers['x-nf-geo']) {
      const geo = JSON.parse(Buffer.from(headers['x-nf-geo'], 'base64').toString('utf8'));
      geoText = `${geo.country?.code || '?'} / ${geo.city || '?'}`;
    }
  } catch (e) {}

  const ua = headers['user-agent'] || 'unknown';
  const timeTW = new Date().toLocaleString('zh-TW', { timeZone: 'Asia/Taipei' });

  console.log(`[TBH-VISIT] 時間=${timeTW} | IP=${ip} | 地區=${geoText} | 裝置=${ua}`);

  return {
    statusCode: 200,
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ ok: true }),
  };
}
