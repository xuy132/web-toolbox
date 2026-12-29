(function (global) {
  const CDN_PRIMARY = 'https://cdn.jsdelivr.net';
  const CDN_FALLBACK = 'https://unpkg.com';

  async function loadScript(url) {
    return new Promise((resolve, reject) => {
      const s = document.createElement('script');
      s.src = url;
      s.async = true;
      s.onload = resolve;
      s.onerror = reject;
      document.head.appendChild(s);
    });
  }

  async function loadFFmpeg() {
    if (global.__ffmpegReady) return global.__ffmpegReady;
    global.__ffmpegReady = (async () => {
      const tryLoad = async (base) => {
        await loadScript(`${base}/npm/@ffmpeg/ffmpeg@0.12.10/dist/umd/ffmpeg.min.js`);
        await loadScript(`${base}/npm/@ffmpeg/util@0.12.1/dist/umd/index.min.js`);
      };
      try {
        await tryLoad(CDN_PRIMARY);
      } catch (e) {
        console.warn('Primary CDN failed, fallback', e);
        await tryLoad(CDN_FALLBACK);
      }
      const { FFmpeg } = FFmpegWASM;
      const { fetchFile, toBlobURL } = FFmpegUtil;
      const ffmpeg = new FFmpeg();
      const base = CDN_PRIMARY + '/npm/@ffmpeg/core@0.12.10/dist/umd';
      await ffmpeg.load({
        coreURL: await toBlobURL(`${base}/ffmpeg-core.js`, 'text/javascript'),
        wasmURL: await toBlobURL(`${base}/ffmpeg-core.wasm`, 'application/wasm')
      });
      return { ffmpeg, fetchFile, toBlobURL };
    })();
    return global.__ffmpegReady;
  }

  global.TBLoader = { loadFFmpeg, loadScript };
})(window);
