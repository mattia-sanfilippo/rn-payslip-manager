export interface DownloadFileOptions {
  filename?: string;
  directory?: string;
  overwrite?: boolean;
}

export interface DownloadFileResult {
  success: boolean;
  uri?: string;
  error?: string;
}
