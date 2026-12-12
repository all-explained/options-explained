import { expect, it } from 'vitest';
import { parts } from '../src/data/curriculum';
import source from '../src/components/layout/CourseNav.astro?raw';

// The pane builds its list from `parts`; this guards against a second hard-coded copy.
it('builds the course pane from the curriculum, not from a copy', () => {
  expect(source).toContain("from '../../data/curriculum'");
  for (const part of parts) expect(source).not.toContain(part.title);
});
