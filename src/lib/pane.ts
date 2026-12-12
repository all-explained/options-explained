/**
 * The course pane (the left contents list): open or closed, and what the reader's choice means on each screen size.
 *
 * Contract for the rest of the site: the state is an attribute on <html> (`data-pane="open|closed"`), set before
 * first paint by the inline script in BaseLayout. The pane is a column on a wide screen and a drawer over the page
 * on a narrow one.
 */

export type PaneState = 'open' | 'closed';

/** Wide screens show the pane as a column; narrower ones as a drawer. Keep in step with the CSS in BaseLayout. */
export const PANE_WIDE_QUERY = '(min-width: 961px)';
export const PANE_STORAGE_KEY = 'pane';

/**
 * The state a page starts in. A wide screen starts open unless the reader closed it before. A narrow screen always
 * starts closed: the drawer covers the page, so it never reopens by itself.
 */
export function initialPaneState(wide: boolean, saved: string | null | undefined): PaneState {
  return wide && saved !== 'closed' ? 'open' : 'closed';
}
