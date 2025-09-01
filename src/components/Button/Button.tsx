import { TouchableOpacity } from "react-native";
import { StyleSheet, useUnistyles } from "react-native-unistyles";
import { Text } from '../Text';

type ButtonProps = {
    title: string;
    onPress: () => void;
    disabled?: boolean;
}

export const Button = ({ title, onPress, disabled }: ButtonProps) => {
    const {theme} = useUnistyles();

    return (
        <TouchableOpacity onPress={onPress} style={styles.container} disabled={disabled}>
            <Text variant="subheading" color={theme.colors.tertiary}>{title}</Text>
        </TouchableOpacity>
    );
};

const styles = StyleSheet.create(theme => ({
    container: {
        backgroundColor: theme.colors.primary,
        borderRadius: theme.sizes.extraExtraLarge,
        paddingHorizontal: theme.spacing.large,
        paddingVertical: theme.spacing.large,
        alignItems: "center",
    },
}))
