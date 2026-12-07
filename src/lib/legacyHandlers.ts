export function invokeLegacyHandler(name: string, ...args: string[]): void {
  const handler = Reflect.get(window, name);
  if (typeof handler !== "function") {
    console.error(`Page handler is not available: ${name}`);
    return;
  }
  handler(...args);
}
