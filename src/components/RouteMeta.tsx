import { useEffect, useRef } from 'react';
import { useLocation } from 'react-router-dom';
import { getPageMetadata } from '../utils/pageMetadata';
export default function RouteMeta() {
  const { pathname } = useLocation();
  const previousPath = useRef(pathname);
  useEffect(() => {
    const meta = getPageMetadata(pathname);
    document.title = meta.title;
    const set = (key: string, value: string, property = false) => {
      const attribute = property ? 'property' : 'name';
      let tag = document.head.querySelector<HTMLMetaElement>(`meta[${attribute}="${key}"]`);
      if (!tag) { tag = document.createElement('meta'); tag.setAttribute(attribute, key); document.head.appendChild(tag); }
      tag.content = value;
    };
    set('description', meta.description); set('robots', meta.noindex ? 'noindex, follow' : 'index, follow');
    for (const [key, value] of Object.entries({title: meta.title, description: meta.description, url: meta.url, image: meta.image, type: 'website'})) set('og:' + key, value, true);
    set('twitter:card', 'summary'); set('twitter:title', meta.title); set('twitter:description', meta.description); set('twitter:image', meta.image);
    let canonical = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (!canonical) { canonical = document.createElement('link'); canonical.rel = 'canonical'; document.head.appendChild(canonical); }
    canonical.href = meta.url;
    window.scrollTo({top: 0, behavior: 'auto'});
    document.getElementById('scroll_snap_container')?.scrollTo({top: 0, behavior: 'auto'});
    document.getElementById('navbar')?.classList.toggle('bg-dark', pathname.startsWith('/my-portfolio/game') || pathname.replace(/\/+$/, '') === '/my-portfolio/web');
    if (previousPath.current !== pathname) document.getElementById('main-content')?.focus({preventScroll: true});
    previousPath.current = pathname;
  }, [pathname]);
  return null;
}
