import { Payslip } from "@/types";
import { TouchableOpacity, View } from "react-native";
import { StyleSheet } from "react-native-unistyles";
import { Text } from "../Text";
import { PayslipIcon } from "./components";

type PayslipItemProps = Payslip & {
    onPress: () => void;
};

const formatDate = (dateString: string) => {
    const options: Intl.DateTimeFormatOptions = { year: "numeric", month: "numeric", day: "numeric" };
    return new Date(dateString).toLocaleDateString(undefined, options);
};


export const PayslipItem = ({ id, fromDate, toDate, file, onPress }: PayslipItemProps) => {
    return (
        <TouchableOpacity style={styles.container} onPress={onPress}>
            <PayslipIcon fileType={file.type} />
            <View style={styles.detailsContainer}>
                <Text variant="subheading">Payslip #{id}</Text>
                <View style={styles.row}>
                    <Text variant="body">From {formatDate(fromDate)} to {formatDate(toDate)}</Text>
                </View>
            </View>
        </TouchableOpacity>
    );
}

const styles = StyleSheet.create(theme => ({
    container: {
        backgroundColor: theme.colors.secondary,
        flexDirection: "row",
        alignItems: "center",
        borderRadius: 8,
        padding: 16,
        gap: theme.sizes.small,
    },
    iconContainer: {
        padding: 8,
        backgroundColor: theme.colors.tertiary,
        borderRadius: 16,
    },
    detailsContainer: {
        gap: 8,
    },
    row: {
        flexDirection: "row",
        alignItems: "center",
    },
}));