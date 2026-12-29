# Binary region partition

Root R spans 12×8. A leaf is an empty object; branch has axis, integer offset, left and right. At each branch dimensions derived recursively from parent, with positive nonempty child bounds. Region identifiers are binary path labels beginning R; no mutable coordinate duplication. Maximum16 leaves. Split replaces chosen leaf, requires x or y and strict interior integer offset. Merge replaces parent only if both children are leaves. Sibling merge is exact inverse of its split.

Adjacency is positive overlap along a shared vertical or horizontal boundary. A shared corner has length zero. Compute exact pair list and total area; SVG coordinates are30 times integer geometry. Unit-cell oracle independently fills all96 cells and counts transitions across neighbor edges, comparing area/adjacency and overlap. Test all first and legal second splits and deeper deterministic variants.

Draft separate from applied; Apply clones distinct valid tree, Undo restores previous snapshot, Reset original. History32. Model symbolic only.
