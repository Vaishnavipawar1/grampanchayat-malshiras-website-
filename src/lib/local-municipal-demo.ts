export const localDemoCredentials = import.meta.env.DEV
  ? { email: "admin@malshiras.demo", password: "Malshiras@2026" }
  : { email: "", password: "" };

const activeKey = "malshiras-demo:active";
const sessionKey = "malshiras-demo:session";
const hostedDemoHostname = "grampanchayat-malshiras-website.vercel.app";

export function hostedDemoAvailable() {
  return typeof window !== "undefined" && window.location.hostname === hostedDemoHostname;
}

export function localDemoAvailable() {
  return hostedDemoAvailable() || (import.meta.env.DEV && typeof window !== "undefined" &&
    ["localhost", "127.0.0.1", "[::1]"].includes(window.location.hostname));
}

export function localDemoActive() {
  if (hostedDemoAvailable()) return true;
  if (!localDemoAvailable()) return false;
  try { return localStorage.getItem(activeKey) === "1"; } catch { return false; }
}

export function localDemoSignedIn() {
  if (!localDemoActive()) return false;
  try { return sessionStorage.getItem(sessionKey) === "1"; } catch { return false; }
}

export function startLocalDemo(email: string, password: string) {
  if (!import.meta.env.DEV || !localDemoAvailable() || email.toLowerCase() !== localDemoCredentials.email || password !== localDemoCredentials.password) return false;
  openBrowserDemo();
  return true;
}

export function openBrowserDemo() {
  if (!localDemoAvailable()) return;
  sessionStorage.setItem(sessionKey, "1");
  if (!hostedDemoAvailable()) localStorage.setItem(activeKey, "1");
}

export function endLocalDemo() {
  if (!localDemoAvailable()) return;
  sessionStorage.removeItem(sessionKey);
  localStorage.removeItem(activeKey);
}

export function readDemoData<T>(key: string, fallback: T): T {
  if (!localDemoActive()) return fallback;
  const data = localStorage.getItem(`malshiras-demo:data:${key}`);
  return data ? JSON.parse(data) as T : fallback;
}

export function writeDemoData<T>(key: string, data: T) {
  if (!localDemoSignedIn()) throw new Error("Open the local demo in this tab to save changes.");
  localStorage.setItem(`malshiras-demo:data:${key}`, JSON.stringify(data));
}
