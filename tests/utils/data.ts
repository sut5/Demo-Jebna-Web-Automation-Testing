export function buildDynamicEmail(template: string): string {
  const timestamp = Date.now().toString();
  const random = Math.random().toString(36).slice(2, 8);

  return template
    .replaceAll('{timestamp}', timestamp)
    .replaceAll('{random}', random);
}
