"use client";

import { useEffect, useState } from "react";
import {
  CMS_DATA_VERSION,
  CMS_DATA_VERSION_KEY,
  CMS_STORAGE_KEY,
  CMS_UPDATED_EVENT,
  defaultCmsContent,
  normalizeCmsContent,
  type CmsContent
} from "@/lib/cms";

export function readCmsContent(): CmsContent {
  if (typeof window === "undefined") {
    return defaultCmsContent;
  }

  if (window.localStorage.getItem(CMS_DATA_VERSION_KEY) !== CMS_DATA_VERSION) {
    window.localStorage.setItem(CMS_STORAGE_KEY, JSON.stringify(defaultCmsContent));
    window.localStorage.setItem(CMS_DATA_VERSION_KEY, CMS_DATA_VERSION);
    return defaultCmsContent;
  }

  const saved = window.localStorage.getItem(CMS_STORAGE_KEY);
  if (!saved) {
    return defaultCmsContent;
  }

  try {
    return normalizeCmsContent(JSON.parse(saved) as Partial<CmsContent>);
  } catch {
    return defaultCmsContent;
  }
}

export function saveCmsContent(content: CmsContent) {
  window.localStorage.setItem(CMS_STORAGE_KEY, JSON.stringify(content));
  window.localStorage.setItem(CMS_DATA_VERSION_KEY, CMS_DATA_VERSION);
  window.dispatchEvent(new Event(CMS_UPDATED_EVENT));
}

export function useCmsContent() {
  const [content, setContent] = useState<CmsContent>(defaultCmsContent);

  useEffect(() => {
    const refresh = () => setContent(readCmsContent());
    refresh();
    window.addEventListener("storage", refresh);
    window.addEventListener(CMS_UPDATED_EVENT, refresh);

    return () => {
      window.removeEventListener("storage", refresh);
      window.removeEventListener(CMS_UPDATED_EVENT, refresh);
    };
  }, []);

  return content;
}
