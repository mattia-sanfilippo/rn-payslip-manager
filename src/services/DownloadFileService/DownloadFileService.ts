import { Asset } from 'expo-asset';
import * as FileSystem from 'expo-file-system';
import { DownloadFileOptions, DownloadFileResult } from './DownloadFileService.types';

export class DownloadFileService {
  /**
   * Downloads an asset from expo module and saves it to the specified directory
   * @param assetModule - The asset module to download (e.g., require('@/assets/files/payslip1.pdf'))
   * @param options - Download options including filename, directory, and overwrite behavior
   * @returns Promise<DownloadResult> - Result of the download operation
   */
  static async copyAsset(
    assetModule: any,
    options: DownloadFileOptions = {}
  ): Promise<DownloadFileResult> {
    try {
      const {
        filename,
        directory = FileSystem.documentDirectory,
        overwrite = true
      } = options;

      const asset = Asset.fromModule(assetModule);
      await asset.downloadAsync();

      if (!asset.localUri) {
        return {
          success: false,
          error: 'Failed to download asset - no local URI available'
        };
      }

      const finalFilename = filename || this.extractFilenameFromAsset(asset);
      const destinationUri = `${directory}${finalFilename}`;

      if (!overwrite) {
        const fileInfo = await FileSystem.getInfoAsync(destinationUri);
        if (fileInfo.exists) {
          return {
            success: false,
            error: 'File already exists and overwrite is disabled'
          };
        }
      }

      await FileSystem.copyAsync({from: asset.localUri, to: destinationUri});

      return {
        success: true,
        uri: destinationUri
      };
    } catch (error) {
      return {
        success: false,
        error: error instanceof Error ? error.message : 'Unknown error occurred'
      };
    }
  }

  /**
   * Downloads a file from a URL to the specified directory
   * @param url - The URL to download from
   * @param options - Download options including filename, directory, and overwrite behavior
   * @returns Promise<DownloadResult> - Result of the download operation
   */
  static async downloadFromUrl(
    url: string,
    options: DownloadFileOptions = {}
  ): Promise<DownloadFileResult> {
    try {
      const {
        filename,
        directory = FileSystem.documentDirectory,
        overwrite = true
      } = options;

      const finalFilename = filename || this.extractFilenameFromUrl(url);
      const destinationUri = `${directory}${finalFilename}`;

      if (!overwrite) {
        const fileInfo = await FileSystem.getInfoAsync(destinationUri);
        if (fileInfo.exists) {
          return {
            success: false,
            error: 'File already exists and overwrite is disabled'
          };
        }
      }

      await FileSystem.downloadAsync(url, destinationUri);

      return {
        success: true,
        uri: destinationUri
      };
    } catch (error) {
      return {
        success: false,
        error: error instanceof Error ? error.message : 'Unknown error occurred'
      };
    }
  }

  /**
   * Gets the local URI of an asset without downloading it to a custom location
   * @param assetModule - The asset module to get URI for
   * @returns Promise<string | null> - The local URI of the asset
   */
  static async getAssetUri(assetModule: any): Promise<string | null> {
    try {
      const asset = Asset.fromModule(assetModule);
      await asset.downloadAsync();
      return asset.localUri;
    } catch (error) {
      console.error('Error getting asset URI:', error);
      return null;
    }
  }

  /**
   * Checks if a file exists at the given path
   * @param uri - The file URI to check
   * @returns Promise<boolean> - Whether the file exists
   */
  static async fileExists(uri: string): Promise<boolean> {
    try {
      const fileInfo = await FileSystem.getInfoAsync(uri);
      return fileInfo.exists;
    } catch {
      return false;
    }
  }

  /**
   * Deletes a file at the given path
   * @param uri - The file URI to delete
   * @returns Promise<boolean> - Whether the deletion was successful
   */
  static async deleteFile(uri: string): Promise<boolean> {
    try {
      await FileSystem.deleteAsync(uri);
      return true;
    } catch {
      return false;
    }
  }

  /**
   * Gets common download directories
   */
  static getDirectories() {
    return {
      document: FileSystem.documentDirectory,
      cache: FileSystem.cacheDirectory,
      bundle: FileSystem.bundleDirectory
    };
  }

  /**
   * Extracts filename from asset object
   * @private
   */
  private static extractFilenameFromAsset(asset: Asset): string {
    if (asset.name && asset.type) {
      return `${asset.name}.${asset.type}`;
    }
    if (asset.uri) {
      return this.extractFilenameFromUrl(asset.uri);
    }
    return `asset_${Date.now()}`;
  }

  /**
   * Extracts filename from URL
   * @private
   */
  private static extractFilenameFromUrl(url: string): string {
    const pathname = new URL(url).pathname;
    const filename = pathname.split('/').pop();
    return filename || `file_${Date.now()}`;
  }
}
