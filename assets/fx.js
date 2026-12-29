(() => {
  const FALLBACK_RATES = {
    base: "USD",
    date: "fallback-static",
    rates: { USD: 1, CNY: 7.25, EUR: 0.92, HKD: 7.78, JPY: 155.0, GBP: 0.79 }
  };
  const CACHE_KEY = "wt_fx_cache_v1";
  const TTL_MS = 6 * 3600 * 1000;
  const ENDPOINTS = [
    "https://open.er-api.com/v6/latest/USD",
    "https://api.frankfurter.app/latest?from=USD"
  ];

  async function fetchJsonWithTimeout(url, timeoutMs = 3000) {
    const ctrl = new AbortController();
    const timer = setTimeout(() => ctrl.abort(), timeoutMs);
    try {
      const res = await fetch(url, { signal: ctrl.signal, cache: "no-store" });
      if (!res.ok) throw new Error("HTTP " + res.status);
      return await res.json();
    } finally {
      clearTimeout(timer);
    }
  }

  function normalizeRates(data) {
    if (!data || typeof data.rates !== "object") return null;
    const rates = { USD: 1, ...data.rates };
    if (!rates.CNY) return null;
    return {
      base: "USD",
      date: data.time_last_update_utc || data.date || new Date().toISOString().slice(0, 10),
      rates
    };
  }

  async function getFxRates(onStatus) {
    try {
      const cached = JSON.parse(localStorage.getItem(CACHE_KEY) || "null");
      if (cached && Date.now() - cached.savedAt < TTL_MS && cached.data?.rates?.CNY) {
        onStatus?.(`已使用缓存汇率（${cached.data.date}），可手动修改`);
        return cached.data;
      }
    } catch (_) {}

    for (const url of ENDPOINTS) {
      try {
        const raw = await fetchJsonWithTimeout(url);
        const norm = normalizeRates(raw);
        if (norm) {
          try {
            localStorage.setItem(CACHE_KEY, JSON.stringify({ savedAt: Date.now(), data: norm }));
          } catch (_) {}
          onStatus?.(`已同步参考汇率（${norm.date}），非银行实时牌价`);
          return norm;
        }
      } catch (_) {}
    }

    onStatus?.("在线汇率接口暂不可用，已切换内置参考汇率（可手动修改）");
    return FALLBACK_RATES;
  }

  function convertAmount(amount, from, to, fx) {
    const rFrom = fx.rates[from];
    const rTo = fx.rates[to];
    if (!rFrom || !rTo) return NaN;
    return (Number(amount) / rFrom) * rTo;
  }

  window.WTFx = { getFxRates, convertAmount, FALLBACK_RATES };
})();
