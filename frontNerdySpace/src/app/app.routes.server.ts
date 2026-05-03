import { RenderMode, ServerRoute } from '@angular/ssr';

export const serverRoutes: ServerRoute[] = [
  {
    path: 'books/edit/:id',
    renderMode: RenderMode.Client
  },
  {
    path: 'books/:id',
    renderMode: RenderMode.Client
  },
  {
    path: 'authors/edit/:id',
    renderMode: RenderMode.Client
  },
  {
    path: 'members/edit/:id',
    renderMode: RenderMode.Client
  },
  {
    path: 'loans/edit/:id',
    renderMode: RenderMode.Client
  },
  {
    path: '**',
    renderMode: RenderMode.Prerender
  }
];
