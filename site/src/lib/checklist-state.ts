// Storage contains only known checklist IDs, never personal or project information.
export function restoreChecklist(raw: string | null, allowedIds: readonly string[]): string[] {
  if (!raw) return [];
  try {
    const stored: unknown = JSON.parse(raw);
    if (!Array.isArray(stored)) return [];
    return allowedIds.filter(id => stored.includes(id));
  } catch {
    return [];
  }
}
