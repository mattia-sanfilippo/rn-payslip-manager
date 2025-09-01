import { PayslipFileType } from "@/types";
import Ionicons from "@expo/vector-icons/Ionicons";
import { View } from "react-native";
import { StyleSheet, useUnistyles } from "react-native-unistyles";

type PayslipIconProps = {
    fileType: PayslipFileType;
}

const getIconName = (fileType: PayslipFileType): keyof typeof Ionicons.glyphMap => {
    if (fileType === "image") {
        return "image-outline";
    }

    return "document-text-outline";
};

export const PayslipIcon = ({ fileType }: PayslipIconProps) => {
    const {theme} = useUnistyles();
    const iconName = getIconName(fileType);

    return (
        <View style={styles.container}>
            <Ionicons name={iconName} size={theme.fontSizes.large} color={theme.colors.primary}/>
        </View>
    );
}

const styles = StyleSheet.create(theme => ({
    container: {
        padding: theme.spacing.small,
        backgroundColor: theme.colors.tertiary,
        borderRadius: theme.sizes.large,
    },
}));
