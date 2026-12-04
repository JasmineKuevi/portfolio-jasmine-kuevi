import { describe, expect, it } from 'vitest';
import { filterProjects } from '@/lib/portfolio';
describe('Project filters', () => {
  it('shows all five projects for Tous', () => { expect(filterProjects('Tous').map(p => p.id)).toEqual(['scolaris', 'factiva', 'medilink', 'birthrecord', 'mobile']); });
  it('shows Full Stack web projects only', () => { expect(filterProjects('Full Stack').map(p => p.id)).toEqual(['scolaris', 'medilink', 'birthrecord']); });
  it('shows FACTIVA for Architecture / SaaS', () => { expect(filterProjects('Architecture / SaaS').map(p => p.id)).toEqual(['factiva']); });
  it('shows mobile interfaces for Mobile', () => { expect(filterProjects('Mobile').map(p => p.id)).toEqual(['mobile']); });
});