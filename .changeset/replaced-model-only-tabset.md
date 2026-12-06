---
"@fragiola/dockable": patch
"@fragiola/dockable-react": patch
---

Two core fixes. No API change.

- A root that gets a new `model` no longer keeps the previous model's content elements
  (`data-dockable-moveable`) parked in it: in React every replaced model left its own behind.
- A layout left with a single tabset is no longer maximized: a close, a move, a pop out or a loaded
  document that leaves the maximized tabset as the only one of its layout restores it, the state
  `tabset.maximize` refuses.

Internal: the unused `stringSchema` fragment is removed.
