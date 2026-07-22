/**
 * Pure business logic: how long the brand has been operating, computed live
 * from BrandProfile.established rather than typed as a fixed string that
 * goes stale. No DOM access — kept separate from StatCounter (the Component)
 * so the math is unit-testable on its own.
 */
export class TenureService {
  static yearsSince(isoDate, now = new Date()) {
    const start = new Date(isoDate);
    const msPerYear = 365.25 * 24 * 60 * 60 * 1000;
    return (now.getTime() - start.getTime()) / msPerYear;
  }

  static wholeYearsSince(isoDate, now = new Date()) {
    return Math.floor(TenureService.yearsSince(isoDate, now));
  }
}
