/**
 * Helpers for paginated list endpoints.
 * The database does the work (.sort().skip().limit()); this file only builds the
 * sort specification and the pagination block of the response.
 */

/** "-createdAt" -> "-createdAt -_id": _id breaks ties so pages never overlap or skip records. */
export const sortWithTieBreaker = (sort) => `${sort} ${sort.startsWith('-') ? '-_id' : '_id'}`;

export const skipFor = ({ page, limit }) => (page - 1) * limit;

export function paginationMeta({ page, limit, total }) {
  const totalPages = Math.max(Math.ceil(total / limit), 1);

  return {
    page,
    limit,
    total,
    totalPages,
    hasNextPage: page < totalPages,
    hasPrevPage: page > 1,
  };
}
