// Reader for CHANGELOG.md (ES module)
// -----------------------------------------
// The popup's "What's new" view shows the same CHANGELOG.md that is in the
// repository: the file is packed with the extension and read here, so the
// changes are written once. Only the few shapes that file uses are
// understood:
//
//   ## v0.2.0 - 2026-11-27 &nbsp; <sub>`FEATURES` `DOCS`</sub>   a version
//   ### Added                                                     a group
//    - Added text wrapping for constants                          an entry
//
// Everything else (the title, the list of links, the rules) is skipped.

/**
 * @param {string} text  the contents of CHANGELOG.md
 * @returns {{version: string, date: string, tags: string[],
 *            groups: {title: string, items: string[]}[]}[]}  newest first,
 *            as in the file
 */
export function parseChangelog(text) {
  const versions = [];
  let version = null;
  let group = null;
  for (const raw of text.split(/\r?\n/)) {
    const line = raw.trim();
    const heading = /^##\s+v?(\d+(?:\.\d+)*)\s*(?:-\s*(\d{4}-\d{2}-\d{2}))?(.*)$/.exec(line);
    if (heading) {
      const tags = [...heading[3].matchAll(/`([^`]+)`/g)].map((match) => match[1]);
      version = { version: heading[1], date: heading[2] ?? '', tags, groups: [] };
      versions.push(version);
      group = null;
      continue;
    }
    if (!version) continue;
    const title = /^###\s+(.+)$/.exec(line);
    if (title) {
      group = { title: title[1].trim(), items: [] };
      version.groups.push(group);
      continue;
    }
    const item = /^[-*]\s+(.+)$/.exec(line);
    if (item && group) group.items.push(item[1]);
  }
  return versions;
}
