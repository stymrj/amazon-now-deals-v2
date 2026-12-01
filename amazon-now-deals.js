(() => {
  const hosted = 'https://satyamraj.in/Amazon-Now-Deals/dist/deals.js';
  const fallback = 'https://cdn.jsdelivr.net/gh/stymrj/amazon-now-deals-v2@main/amazon-now-deals.full.js';
  fetch(hosted + '?t=' + Date.now(), { cache: 'no-store' })
    .then(response => {
      if (!response.ok) throw new Error('Hosted bundle unavailable');
      return response.text();
    })
    .then(code => {
      if (!/^\/\*! Amazon Now Deals release: \d+\.\d+\.\d+ \*\//.test(code)) throw new Error('Hosted release unavailable');
      (0, eval)(code);
    })
    .catch(() => {
      const script = document.createElement('script');
      script.src = fallback + '?t=' + Date.now();
      document.body.appendChild(script);
    });
})();
