'use strict';

/**
 * Returns one page of items. Pages are numbered from 1.
 * paginate([a,b,c,d,e], 2, 2) → { items: [c, d], page: 2, totalPages: 3 }
 */
function paginate(items, page, pageSize) {
  const totalPages = Math.floor(items.length / pageSize);
  const start = page * pageSize;
  return {
    items: items.slice(start, start + pageSize),
    page,
    totalPages,
  };
}

module.exports = { paginate };
