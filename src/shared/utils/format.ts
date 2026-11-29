export const formatPrice = (price: number) => {
  return new Intl.NumberFormat("vi-VN").format(Math.round(price || 0)) + "đ";
};

export const resolveImageUrl = (
  url?: string | null,
  fallback = "/uploads/03321697-61dc-4f30-8da7-d25085a78741.webp"
) => {
  if (!url) return fallback;
  const normalized = url
    .replace(/^\/?uploads\/ivy\//, "/uploads/products/")
    .replace(/^ivy\//, "products/");
  if (normalized.startsWith("http") || normalized.startsWith("/")) return normalized;
  return `/uploads/${normalized}`;
};

export const isLightColorHex = (hex?: string | null): boolean => {
  if (!hex) return false;
  const clean = hex.trim().replace(/^#/, "");
  let r = 0;
  let g = 0;
  let b = 0;
  if (clean.length === 3) {
    r = parseInt(clean[0] + clean[0], 16);
    g = parseInt(clean[1] + clean[1], 16);
    b = parseInt(clean[2] + clean[2], 16);
  } else if (clean.length === 6) {
    r = parseInt(clean.slice(0, 2), 16);
    g = parseInt(clean.slice(2, 4), 16);
    b = parseInt(clean.slice(4, 6), 16);
  } else {
    return false;
  }
  if (Number.isNaN(r) || Number.isNaN(g) || Number.isNaN(b)) return false;
  const luminance = (0.299 * r + 0.587 * g + 0.114 * b) / 255;
  return luminance > 0.68;
};


