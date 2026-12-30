// GURU: no analytics, no tracking, nothing leaves the device.
export type StatEvent = 'design_created' | 'template_opened' | 'export' | 'generate_used' | 'chatgpt_used' | 'photo_placed' | 'mcp_opened';
export function sharingOn(): boolean { return false; }
export function setSharing(_on: boolean) {}
export function pingOncePerDay() {}
export function track(_name: StatEvent) {}
export type SubscribeResult = 'ok' | 'invalid' | 'limited' | 'failed';
export async function subscribe(_email: string, _source: 'footer' | 'export'): Promise<SubscribeResult> { return 'failed'; }
export const isSubscribed = () => true;
function read(key: string): string | null { try { return localStorage.getItem(key); } catch { return null; } }
function write(key: string, value: string) { try { localStorage.setItem(key, value); } catch {} }
export const exportNoteSeen = () => read('guru:export-note') === '1';
export const markExportNoteSeen = () => write('guru:export-note', '1');
export type Usage = { installs30d: number; designs: number; exports: number };
export function useUsage(): Usage | null { return null; }
export const SHOW_USAGE_FROM = Number.MAX_SAFE_INTEGER;
