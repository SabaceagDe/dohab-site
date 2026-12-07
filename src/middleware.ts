/**
 * dohab.be/admin a déménagé dans DO HAB Gestion (pointage.dohab.be/admin) :
 * un seul admin pour l'équipe, les paiements et les réalisations, sur la même
 * base dohab-db. Ici, toute adresse /admin renvoie vers la même page dans
 * Gestion (mêmes numéros de commande et de réalisation : même base).
 *
 * Redirection 302 (temporaire) : les navigateurs ne la mémorisent pas pour
 * toujours, on peut revenir en arrière. Un formulaire envoyé à l'ancien admin
 * (page restée ouverte) reçoit 410 : rien n'est enregistré ici.
 *
 * Le site public ne passe jamais par ici.
 */
import { defineMiddleware } from 'astro:middleware';

export const GESTION = 'https://pointage.dohab.be';

/** Chemin dans Gestion qui correspond à une adresse de l'ancien admin. */
export function gestionPath(pathname: string): string {
  const p = pathname.replace(/\/+$/, '') || '/';
  if (p === '/admin') return '/admin/paiements';
  if (p === '/admin/export.csv') return '/admin/paiements.csv';
  if (/^\/admin\/paiements(\/\d{1,9})?$/.test(p)) return p;
  if (/^\/admin\/realisations(\/(\d{1,9}|nouvelle))?$/.test(p)) return p;
  if (p === '/admin/calcul') return p;
  return '/admin';
}

export const onRequest = defineMiddleware(async (context, next) => {
  const { pathname } = context.url;
  if (pathname !== '/admin' && !pathname.startsWith('/admin/')) return next();

  const headers = { 'Cache-Control': 'no-store', 'X-Robots-Tag': 'noindex, nofollow' };
  const method = context.request.method;
  if (method !== 'GET' && method !== 'HEAD') {
    return new Response('Cet admin a déménagé : DO HAB Gestion, https://pointage.dohab.be/admin', {
      status: 410,
      headers: { ...headers, 'Content-Type': 'text/plain; charset=utf-8' }
    });
  }
  return new Response(null, {
    status: 302,
    headers: { ...headers, Location: GESTION + gestionPath(pathname) }
  });
});
