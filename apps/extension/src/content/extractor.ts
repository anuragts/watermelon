export interface PageMetadata {
  url: string;
  title: string;
  description: string;
  favicon: string;
  ogImage: string;
}

export function extractMetadata(): PageMetadata {
  const url = window.location.href;
  const title =
    getMetaContent("og:title") ||
    getMetaContent("twitter:title") ||
    document.title ||
    url;

  const description =
    getMetaContent("og:description") ||
    getMetaContent("twitter:description") ||
    getMetaContent("description") ||
    "";

  const ogImage =
    getMetaContent("og:image") || getMetaContent("twitter:image") || "";

  const favicon = getFavicon();

  return { url, title, description, favicon, ogImage };
}

function getMetaContent(nameOrProperty: string): string {
  const meta =
    document.querySelector<HTMLMetaElement>(
      `meta[property="${nameOrProperty}"]`,
    ) ||
    document.querySelector<HTMLMetaElement>(`meta[name="${nameOrProperty}"]`);
  return meta?.content ?? "";
}

function getFavicon(): string {
  const link = document.querySelector<HTMLLinkElement>(
    'link[rel="icon"], link[rel="shortcut icon"]',
  );
  if (link?.href) return link.href;

  return `${window.location.origin}/favicon.ico`;
}

// Listen for messages from popup/background
chrome.runtime.onMessage.addListener((message, _sender, sendResponse) => {
  if (message.type === "EXTRACT_METADATA") {
    sendResponse(extractMetadata());
  }
  return true;
});
