import { BrandProfile } from '../models/BrandProfile.js';
import { SocialProof } from '../models/SocialProof.js';
import { TenureService } from '../services/TenureService.js';

const SOURCES = {
  tenure: () => TenureService.wholeYearsSince(BrandProfile.established),
  followers: () => SocialProof.followers,
  rating: () => SocialProof.rating,
  reviewCount: () => SocialProof.reviewCount,
};

/**
 * Animates bento stat tiles from 0 up to their target value once scrolled
 * into view. Targets come either from a literal data-count-target on the
 * element, or from a named data-count-source resolved against the brand's
 * Models/Services (so "years running" stays correct without editing markup
 * every year). Same IntersectionObserver + reduced-motion shape as ScrollReveal.
 */
export class StatCounter {
  constructor({ selector = '[data-count-target], [data-count-source]', duration = 1200 } = {}) {
    this.selector = selector;
    this.duration = duration;
    this.reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  }

  init() {
    const elements = document.querySelectorAll(this.selector);
    if (!elements.length) return this;

    if (this.reduceMotion || !('IntersectionObserver' in window)) {
      elements.forEach((el) => this.render(el, this.resolveTarget(el)));
      return this;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            this.animate(entry.target, this.resolveTarget(entry.target));
            observer.unobserve(entry.target);
          }
        }
      },
      { threshold: 0.4 }
    );

    elements.forEach((el) => observer.observe(el));
    return this;
  }

  resolveTarget(el) {
    if (el.dataset.countSource) {
      const resolver = SOURCES[el.dataset.countSource];
      if (resolver) return resolver();
    }
    return Number(el.dataset.countTarget ?? 0);
  }

  animate(el, target) {
    const decimals = Number(el.dataset.countDecimals ?? 0);
    const start = performance.now();

    const step = (now) => {
      const progress = Math.min((now - start) / this.duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      this.render(el, target * eased, decimals);
      if (progress < 1) requestAnimationFrame(step);
    };

    requestAnimationFrame(step);
  }

  render(el, value, decimals = Number(el.dataset.countDecimals ?? 0)) {
    const prefix = el.dataset.countPrefix ?? '';
    const suffix = el.dataset.countSuffix ?? '';
    el.textContent = `${prefix}${value.toFixed(decimals)}${suffix}`;
  }
}
