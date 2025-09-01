import { Button, ScreenWrapper, Text } from "@/components";
import { useDownloadFile } from "@/hooks/useDownloadFile";
import { DownloadFileService } from "@/services";
import { useGetPayslip } from "@/state";
import { PayslipFileType } from "@/types";
import { formatDateLong } from "@/utils";
import Ionicons from "@expo/vector-icons/Ionicons";
import { useLocalSearchParams, useRouter } from "expo-router";
import { Alert, View } from "react-native";
import { StyleSheet, useUnistyles } from "react-native-unistyles";

const getIconName = (fileType: PayslipFileType): keyof typeof Ionicons.glyphMap => {
    if (fileType === "image") {
        return "image-outline";
    }

    return "document-text-outline";
};

export default function PayslipDetails() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const { theme } = useUnistyles();
  const payslip = useGetPayslip(id);
  const router = useRouter();
  const { isDownloading, copyAssetWithFeedback } = useDownloadFile();

  const onPressOpen = () => router.push(`/payslips/${id}/view-pdf`);

  const onPressDownload = async () => {
    const documentDir = DownloadFileService.getDirectories().document;
    if (!documentDir) {
      Alert.alert('Error', 'Document directory not available');
      return;
    }

    await copyAssetWithFeedback(
      require('@/assets/files/payslip1.pdf'),
      {
        filename: `payslip-${id}.pdf`,
        directory: documentDir
      }
    );
  };

  return (
    <ScreenWrapper>
      <View style={styles.headerContainer}>
        <Ionicons 
          name={getIconName(payslip?.file.type)} 
          size={36} 
          color={theme.colors.primary}
        />
        <Text variant="heading">Payslip #{id}</Text>
      </View>
      <View style={styles.dataContainer}>
        <View>
          <Text variant="body">From</Text>
          <Text variant="subheading">{formatDateLong(payslip?.fromDate)}</Text>
        </View>
        <View>
          <Text variant="body">To</Text>
          <Text variant="subheading">{formatDateLong(payslip?.toDate)}</Text>
        </View>
        <View>
          <Text variant="body">File type</Text>
          <Text variant="subheading">{payslip?.file.type}</Text>
        </View>
      </View>
      <View style={styles.buttonsContainer}>
        <Button title="Preview" onPress={onPressOpen} />
        <Button 
          title={isDownloading ? "Downloading..." : "Download"} 
          onPress={onPressDownload}
        />
      </View>
    </ScreenWrapper>
  );
}

const styles = StyleSheet.create(theme => ({
  buttonsContainer: {
    flexDirection: "row",
    gap: theme.spacing.large,
    justifyContent: "center",
  },
  dataContainer: {
    gap: theme.spacing.large,
    paddingVertical: theme.spacing.large,
  },
  headerContainer: {
    padding: theme.spacing.small,
    alignItems: "center",
  },
}));
