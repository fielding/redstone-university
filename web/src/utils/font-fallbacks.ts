import youngSerif from '@capsizecss/metrics/youngSerif';
import literata from '@capsizecss/metrics/literata';
import hankenGrotesk from '@capsizecss/metrics/hankenGrotesk';
import firaCode from '@capsizecss/metrics/firaCode';
import georgia from '@capsizecss/metrics/georgia';
import arial from '@capsizecss/metrics/arial';
import courierNew from '@capsizecss/metrics/courierNew';

type Metrics = typeof georgia;

/**
 * A system font re-proportioned to match a web font, so the swap when the web
 * font arrives doesn't reflow text. The overrides rescale the fallback's
 * average glyph width (size-adjust) and its vertical metrics to the web font's.
 */
function fallbackFace(name: string, local: string, web: Metrics, system: Metrics): string {
    const width = (m: Metrics) => m.xWidthAvg / m.unitsPerEm;
    const sizeAdjust = width(web) / width(system);
    const scaled = (v: number) => `${((Math.abs(v) / web.unitsPerEm / sizeAdjust) * 100).toFixed(2)}%`;
    return `@font-face{font-family:'${name}';src:local('${local}');size-adjust:${(sizeAdjust * 100).toFixed(2)}%;ascent-override:${scaled(web.ascent)};descent-override:${scaled(web.descent)};line-gap-override:${scaled(web.lineGap)}}`;
}

export const fontFallbackCss = [
    fallbackFace('Young Serif Fallback', 'Georgia', youngSerif, georgia),
    fallbackFace('Literata Fallback', 'Georgia', literata, georgia),
    fallbackFace('Hanken Grotesk Fallback', 'Arial', hankenGrotesk, arial),
    fallbackFace('Fira Code Fallback', 'Courier New', firaCode, courierNew),
].join('\n');
