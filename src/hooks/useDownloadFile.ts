import { DownloadFileOptions, DownloadFileResult, DownloadFileService } from '@/services';
import { useState } from 'react';
import { Alert } from 'react-native';

interface UseDownloadFileState {
  isDownloading: boolean;
  lastResult: DownloadFileResult | null;
}

interface UseDownloadFileReturn extends UseDownloadFileState {
  copyAsset: (assetModule: any, options?: DownloadFileOptions) => Promise<DownloadFileResult>;
  downloadFromUrl: (url: string, options?: DownloadFileOptions) => Promise<DownloadFileResult>;
  copyAssetWithFeedback: (assetModule: any, options?: DownloadFileOptions) => Promise<void>;
  downloadFromUrlWithFeedback: (url: string, options?: DownloadFileOptions) => Promise<void>;
  reset: () => void;
}

export const useDownloadFile = (): UseDownloadFileReturn => {
  const [state, setState] = useState<UseDownloadFileState>({
    isDownloading: false,
    lastResult: null,
  });

  const copyAsset = async (
    assetModule: any,
    options?: DownloadFileOptions
  ): Promise<DownloadFileResult> => {
    setState(prev => ({ ...prev, isDownloading: true }));
    
    try {
      const result = await DownloadFileService.copyAsset(assetModule, options);
      setState(prev => ({ ...prev, isDownloading: false, lastResult: result }));
      return result;
    } catch (error) {
      const errorResult: DownloadFileResult = {
        success: false,
        error: error instanceof Error ? error.message : 'Unknown error'
      };
      setState(prev => ({ ...prev, isDownloading: false, lastResult: errorResult }));
      return errorResult;
    }
  };

  const downloadFromUrl = async (
    url: string,
    options?: DownloadFileOptions
  ): Promise<DownloadFileResult> => {
    setState(prev => ({ ...prev, isDownloading: true }));
    
    try {
      const result = await DownloadFileService.downloadFromUrl(url, options);
      setState(prev => ({ ...prev, isDownloading: false, lastResult: result }));
      return result;
    } catch (error) {
      const errorResult: DownloadFileResult = {
        success: false,
        error: error instanceof Error ? error.message : 'Unknown error'
      };
      setState(prev => ({ ...prev, isDownloading: false, lastResult: errorResult }));
      return errorResult;
    }
  };

  const copyAssetWithFeedback = async (
    assetModule: any,
    options?: DownloadFileOptions
  ): Promise<void> => {
    const result = await copyAsset(assetModule, options);
    
    if (result.success) {
      Alert.alert('Success', `File downloaded successfully to '${result.uri}'!`);
    } else {
      Alert.alert('Error', result.error || 'Download failed');
    }
  };

  const downloadFromUrlWithFeedback = async (
    url: string,
    options?: DownloadFileOptions
  ): Promise<void> => {
    const result = await downloadFromUrl(url, options);
    
    if (result.success) {
      Alert.alert('Success', 'File downloaded successfully!');
    } else {
      Alert.alert('Error', result.error || 'Download failed');
    }
  };

  const reset = () => {
    setState({
      isDownloading: false,
      lastResult: null,
    });
  };

  return {
    ...state,
    copyAsset,
    downloadFromUrl,
    copyAssetWithFeedback,
    downloadFromUrlWithFeedback,
    reset,
  };
};
