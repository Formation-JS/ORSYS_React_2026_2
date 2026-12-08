import { LRUCache } from 'lru-cache';

const requestCache = new LRUCache<string, Promise<unknown>>({ 
  max: 50
});

function getCacheKey(key: string) {
  return key.trim().toLowerCase();
}

export function getOrCreateCache<T>(key : string, request: () => Promise<T> ) : Promise<T> { 
  // Cleanup de la clef
  const cacheKey = getCacheKey(key);

  // Vérification du cache
  const cached = requestCache.get(cacheKey);
  if(cached) {
    return cached as Promise<T>;
  }

  // Execution de la requete sans await !
  const promise = request();

  // Pour éviter l'erreur console quand la promesse n'est pas traiter
  promise.catch(() => {});

  // Mise en cache la promesse
  requestCache.set(cacheKey, promise);

  return promise;
}

export function invalidateCache(key: string) {
    // Cleanup de la clef
  const cacheKey = getCacheKey(key);

  // Retire la valeur du cache
  requestCache.delete(cacheKey);
}
