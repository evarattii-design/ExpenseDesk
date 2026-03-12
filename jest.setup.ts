import "@testing-library/jest-dom";

// Framer Motion uses IntersectionObserver for `whileInView`.
class MockIntersectionObserver implements IntersectionObserver {
  readonly root: Element | Document | null = null;
  readonly rootMargin: string = "0px";
  readonly thresholds: ReadonlyArray<number> = [0];
  observe() {}
  unobserve() {}
  disconnect() {}
  takeRecords(): IntersectionObserverEntry[] {
    return [];
  }
}

const g = globalThis as unknown as { IntersectionObserver?: typeof IntersectionObserver };
g.IntersectionObserver = g.IntersectionObserver ?? (MockIntersectionObserver as unknown as typeof IntersectionObserver);

