export function formatDate(input: string | Date): string {
  const date = new Date(input);

  const day = String(date.getDate()).padStart(2, "0");
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const year = date.getFullYear();

  const hours = String(date.getHours()).padStart(2, "0");
  const minutes = String(date.getMinutes()).padStart(2, "0");

  return `${day}/${month}/${year} ${hours}:${minutes}`;
}

function isIsoDateString(value: unknown): value is string {
  return typeof value === "string" && /^\d{4}-\d{2}-\d{2}T/.test(value);
}

export function formatDatesDeep<T>(data: T): T {
  if (Array.isArray(data)) {
    return data.map((item) => formatDatesDeep(item)) as T;
  }

  if (typeof data === "object" && data !== null) {
    const result: Record<string, unknown> = {};

    for (const [key, value] of Object.entries(data)) {
      if (value instanceof Date || isIsoDateString(value)) {
        result[key] = formatDate(value);
      } else if (Array.isArray(value) || typeof value === "object") {
        result[key] = formatDatesDeep(value);
      } else {
        result[key] = value;
      }
    }

    return result as T;
  }

  return data;
}
