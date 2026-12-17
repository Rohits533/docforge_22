export type WorkbenchFile = {
  id: string;
  name: string;
  size: number;
  pages?: number;
  bytes: ArrayBuffer;
};
export type SearchMatch = {
  page: number; // 0-based
  index: number;
  snippet: string;
  // normalized viewport coords for each text item hit (we compute per page)
};
