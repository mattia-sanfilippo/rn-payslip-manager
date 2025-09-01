import { ScreenWrapper } from "@/components";
import { DownloadFileService } from "@/services";
import { useEffect, useState } from "react";
import Pdf from 'react-native-pdf';
import { StyleSheet } from "react-native-unistyles";

export default function ViewPayslipPdf() {
  const [assetUri, setAssetUri] = useState<string | null>(null);

  useEffect(() => {
    const fetchAssetUri = async () => {
      const uri = await DownloadFileService.getAssetUri(require('@/assets/files/payslip1.pdf'));
      setAssetUri(uri);
    };

    fetchAssetUri();
  }, []);

  if (!assetUri) {
    return null;
  }

  return (
    <ScreenWrapper>
      <Pdf
        onError={console.error}
        source={{ uri: assetUri, cache: true }}
        style={styles.pdf}
      />
    </ScreenWrapper>
  );
}

const styles = StyleSheet.create(theme => ({
  pdf: {
    flex: 1,
    height: '100%',
    width: '100%',
    backgroundColor: theme.colors.background,
  },
}));
