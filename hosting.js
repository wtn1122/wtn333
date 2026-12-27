// Railway supplies its domain automatically after Generate Domain is selected.
export function publicUrl(env) {
  const address = env.RAILWAY_PUBLIC_DOMAIN
    ? `https://${env.RAILWAY_PUBLIC_DOMAIN}`
    : env.RENDER_EXTERNAL_URL || env.PUBLIC_URL || "";
  return address.replace(/\/+$/, "");
}