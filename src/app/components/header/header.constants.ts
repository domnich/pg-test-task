export const PAGE_TITLES = {
  BOOKS_LIST: 'Books List',
  FAVORITES: 'Favorites',
  BOOK_DETAILS: 'Book Details'
} as const;

export const ROUTES = {
  LIST_PAGE: '/list-page',
  FAVORITES: '/favorites',
  BOOK_DETAILS: '/book-details'
} as const;

export type AppRoutesTitles = typeof PAGE_TITLES[keyof typeof PAGE_TITLES];
export type AppRoutesLinks = typeof ROUTES[keyof typeof ROUTES];

export const getRouteTitlesList = () => {
    return new Map<AppRoutesLinks, AppRoutesTitles>([
      [ROUTES.LIST_PAGE, PAGE_TITLES.BOOKS_LIST],
      [ROUTES.FAVORITES, PAGE_TITLES.FAVORITES],
      [ROUTES.BOOK_DETAILS, PAGE_TITLES.BOOK_DETAILS]
    ]);
};