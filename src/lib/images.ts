export function transformedImageUrl(src: string, width: number) {
  const url = new URL(src);
  return `${url.origin}/cdn-cgi/image/format=auto,quality=medium-high,width=${width}${url.pathname}${url.search}`;
}

export function transformedSrcset(src: string, widths: number[]) {
  return widths.map((width) => `${transformedImageUrl(src, width)} ${width}w`).join(", ");
}
