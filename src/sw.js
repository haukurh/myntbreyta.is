const version = 'RELEASE_VERSION';
const ratesRequest = new Request('/currency-rates.json');
const ratesTag = 'currency-rates';

const putInCache = async (request, response) => {
  if (request.method === 'GET' && response.ok && !response.redirected) {
    const cache = await caches.open(version);
    await cache.put(request, response);
  }
};

const fetchRates = async (signal) => {
  const response = await fetch(ratesRequest, { cache: 'no-cache', signal });
  if (response.status !== 200 || response.redirected) {
    throw new Error('Failed to fetch currency rates');
  }
  // A successful HTML error page or an empty feed must not replace offline data.
  const rates = await response.clone().json();
  const eur = typeof rates?.EUR === 'string' ? Number(rates.EUR) : rates?.EUR;
  if (!Number.isFinite(eur) || eur <= 0) {
    throw new Error('Invalid currency rates');
  }
  return response;
};

const syncRates = (event) => {
  if (event.tag === ratesTag) {
    // Let the browser retry failed syncs. A cached fallback is not a refresh.
    event.waitUntil(
      fetchRates(AbortSignal.timeout(5000)).then((response) =>
        putInCache(ratesRequest, response),
      ),
    );
  }
};

self.addEventListener('sync', syncRates);
self.addEventListener('periodicsync', syncRates);

const retryRatesWhenOnline = async () => {
  try {
    const { sync } = self.registration;
    if (sync && !(await sync.getTags()).includes(ratesTag)) {
      await sync.register(ratesTag);
    }
  } catch (error) {
    console.debug('Background currency updates unavailable', error);
  }
};

const cacheIsFresh = (response) => {
  if (response === undefined) {
    console.debug('No response found in cache');
    return false;
  }

  const responseDate = response.headers.get('date');
  const cacheControl = response.headers.get('cache-control');

  if (cacheControl !== null && cacheControl.includes('no-cache')) {
    console.debug('Cache control: no-cache', response);
    return false;
  }

  if (responseDate !== null && cacheControl !== null) {
    const documentDate = new Date(responseDate);
    const match = cacheControl.match(/max-age=(\d+)/);
    const maxAge = match === null ? 0 : Number(match[1]);
    documentDate.setSeconds(documentDate.getSeconds() + maxAge);
    if (new Date() < documentDate) {
      console.debug(
        'Is cache based on cache-control header + document date',
        response,
      );
      return true;
    }
  }

  const expiresHeader = response.headers.get('expires');
  if (expiresHeader !== null && new Date() < new Date(expiresHeader)) {
    console.debug('Is cache based on expires header', response);
    return true;
  }

  // Defaults to false, relaying on explicit cache control headers
  console.debug('Cache should not be used', response);
  return false;
};

const requestAcceptsCache = (request) => {
  return ['default', 'force-cache'].includes(request.cache);
};

const cacheFirst = async (event) => {
  const { request } = event;
  // First try to get the resource from the cache
  const cache = await caches.open(version);
  const cachedResponse = await cache.match(request, { ignoreSearch: true });
  const context = {
    request,
    cachedResponse,
    version,
  };
  if (!cachedResponse) {
    console.debug('No cache for request', context);
  }

  if (requestAcceptsCache(request) && cacheIsFresh(cachedResponse)) {
    console.debug('Serving from fresh cache', context);
    return cachedResponse;
  }

  const isRates = request.method === 'GET' && request.url === ratesRequest.url;
  const fallback = (error) => {
    if (isRates) {
      event.waitUntil(retryRatesWhenOnline());
    }
    if (cachedResponse) {
      console.debug('Falling back to cache', context);
      return cachedResponse;
    }
    throw error;
  };
  if (!self.navigator.onLine) {
    return fallback(new Error('Browser is offline'));
  }

  const signal = AbortSignal.timeout(!cachedResponse ? 5000 : 1000);
  return (isRates ? fetchRates(signal) : fetch(request, { signal }))
    .then((response) => {
      console.debug('Fetching resource over network', context);
      event.waitUntil(putInCache(request, response.clone()));
      return response;
    })
    .catch(fallback);
};

const clearCaches = async () => {
  console.log('clearing all caches');
  await caches.keys().then((cacheNames) => {
    cacheNames.forEach((cacheName) => {
      if (version !== cacheName) {
        caches.delete(cacheName);
      }
    });
  });
};

self.addEventListener('activate', (event) => {
  event.waitUntil(clearCaches());
});

self.addEventListener('install', (event) => {
  event.waitUntil(
    Promise.all([
      caches
        .open(version)
        .then((cache) =>
          cache.addAll([
            '/',
            ratesRequest,
            '/error.html',
            '/assets/css/app-shell.css',
            '/assets/js/main.js',
            '/assets/app.webmanifest',
            '/assets/images/icon.svg',
            '/assets/images/icon.ico',
            '/assets/images/icon-96x96.png',
            '/assets/images/apple-touch-icon.png',
          ]),
        ),
      self.skipWaiting(),
    ]),
  );
});

self.addEventListener('fetch', (event) => {
  console.debug('Service worker intercepting request', event.request);
  event.respondWith(
    cacheFirst(event).catch(async (e) => {
      console.warn('Something went really wrong', { error: e });
      const cache = await self.caches.open(version);
      const cachedErrorPage = await cache.match('/error.html', {
        ignoreSearch: true,
      });
      if (cachedErrorPage) {
        return cachedErrorPage;
      }
      return new Response(
        'Ekki næst að sækja gögn frá myntbreyta.is og viðkomandi gögn ekki aðgengileg í flýtiminni',
        {
          status: 503,
          headers: { 'Content-Type': 'text/plain' },
        },
      );
    }),
  );
});
