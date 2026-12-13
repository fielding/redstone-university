export const SITE = 'https://redstone.university';
export const SITE_NAME = 'Redstone University';

/**
 * Public URL path for a content-collection slug. Source files are named
 * `<module>/draft.md` and use underscores for ordering; neither belongs in a
 * URL (`draft` reads as unfinished to searchers, and Google treats hyphens,
 * not underscores, as word separators).
 */
export function urlFor(slug: string): string {
    const clean = slug
        .replace(/\/draft$/, '')
        .replace(/_/g, '-')
        .replace(/-{2,}/g, '-');
    return `/course/${clean}/`;
}

/** The pre-cleanup URL path, kept alive as a redirect so shared links don't 404. */
export function legacyUrlFor(slug: string): string {
    return `/course/${slug}/`;
}

function stripMarkdown(s: string): string {
    return s
        .replace(/!\[[^\]]*\]\([^)]*\)/g, '')
        .replace(/\[([^\]]+)\]\([^)]*\)/g, '$1')
        .replace(/[*_`]/g, '')
        .replace(/\s+/g, ' ')
        .trim();
}

function truncate(s: string, max: number): string {
    if (s.length <= max) return s;
    // Prefer ending on a full sentence when one fits and isn't trivially short.
    const sentence = s.slice(0, max).match(/^(.{70,}?[.!?])(?=\s|$)(?!.*[.!?]\s)/);
    if (sentence) return sentence[1];
    const cut = s.slice(0, max - 1).replace(/\s+\S*$/, '');
    return `${cut}…`;
}

/**
 * Meta description for a course page, derived from the markdown so new
 * modules get a sensible one without extra authoring: the module's stated
 * learning goals when it has them, otherwise its first prose paragraph.
 */
export function describe(body: string): string {
    const lines = body.split('\n');

    const goalsAt = lines.findIndex((l) => /learning goals/i.test(l));
    if (goalsAt !== -1) {
        const goals: string[] = [];
        for (const line of lines.slice(goalsAt + 1)) {
            if (/^\s*[-*]\s+/.test(line)) {
                // Nested list items belong to the next group (e.g. "Lesson Overview").
                if (/^\s*[-*]\s+\**(lesson overview|build)\**\s*:/i.test(line)) break;
                goals.push(stripMarkdown(line.replace(/^\s*[-*]\s+/, '')).replace(/\.$/, ''));
            } else if (line.trim() !== '' && goals.length) {
                break;
            }
        }
        if (goals.length) return truncate(`${goals.join('. ')}.`, 158);
    }

    const para = body
        .split(/\n{2,}/)
        .map((p) => p.trim())
        .find((p) => p && !/^(#|---|!\[|[-*]\s|\d+\.\s|>|\*\*Edition)/.test(p));
    return para ? truncate(stripMarkdown(para), 158) : '';
}

export function pageTitle(heading: string): string {
    if (heading.includes(SITE_NAME)) return heading;
    const full = `${heading} | ${SITE_NAME}`;
    return full.length <= 68 ? full : heading;
}
