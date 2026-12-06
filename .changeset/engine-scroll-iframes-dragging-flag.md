---
"@fragiola/dockable": patch
---

Engine fixes on scrolled pages and around a drag. No API change.

- A splitter drag that starts after the page scrolled follows the pointer: it no longer jumps by
  the scroll amount (an outline drag committed the wrong split).
- A popout opened from a scrolled page is placed over its tabset: the scroll offset is no longer
  added to its position.
- A tab drag or a splitter drag leaves every iframe of the page the inline `pointer-events` it
  had: an app's own `pointer-events: none` is kept, and no `pointer-events: auto` is left behind.
- `engine.is("splitter-dragging")` stays true for a whole drag that starts within 300 ms of the
  previous one, and one splitter no longer clears the flag of another's drag.
