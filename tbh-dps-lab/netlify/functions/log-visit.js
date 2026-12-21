export default async (req, context) => {
  const ip =
    context?.ip ||
    req.headers.get('x-nf-client-connection-ip') ||
    (req.headers.get('x-forwarded-for') || '').split(',')[0].trim() ||
    'unknown';

  const country = context?.geo?.country?.code || '?';
  const city = context?.geo?.city || '?';
  const ua = req.headers.get('user-agent') || 'unknown';
  const timeTW = new Date().toLocaleString('zh-TW', { timeZone: 'Asia/Taipei' });

  console.log(`[TBH-VISIT] 時間=${timeTW} | IP=${ip} | 地區=${country} / ${city} | 裝置=${ua}`);

  return new Response(JSON.stringify({ ok: true }), {
    status: 200,
    headers: { 'Content-Type': 'application/json' },
  });
};
