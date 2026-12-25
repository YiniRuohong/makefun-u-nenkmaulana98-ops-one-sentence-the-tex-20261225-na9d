export function formatLength(length: number): string {
  return `${length} chars`;
}

export function formatWordCount(length: number): string {
  return length === 1 ? "1 character" : `${length} characters`;
}

export function formatOutputPath(path: string): string {
  return `entry written to ${path}`;
}