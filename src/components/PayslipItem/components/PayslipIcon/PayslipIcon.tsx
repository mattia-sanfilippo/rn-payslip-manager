import { PayslipFileType } from "@/types";
import { getIconNameByFileType } from "@/utils";
import Ionicons from "@expo/vector-icons/Ionicons";
import { View } from "react-native";
import { StyleSheet, useUnistyles } from "react-native-unistyles";

type PayslipIconProps = {
    fileType: PayslipFileType;
}

export const PayslipIcon = ({ fileType }: PayslipIconProps) => {
    const {theme} = useUnistyles();
    const iconName = getIconNameByFileType(fileType);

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
