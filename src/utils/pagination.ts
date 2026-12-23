export function parsePage(page: unknown = '1', pageSize: unknown = '20') {
  const positive = (value: unknown): value is string =>
    typeof value === 'string' && /^[1-9]\d*$/.test(value);
  if (!positive(page) || !positive(pageSize)) return null;

  const number = Number(page);
  const size = Number(pageSize);
  if (number > 1_000_000 || size > 100) return null;

  return { page: number, pageSize: size, offset: number * size };
}

export function pageInfo(page: number, pageSize: number, total: number) {
  const totalPages = Math.floor(total / pageSize);
  return { page, pageSize, total, totalPages, hasNext: page < totalPages };
}
