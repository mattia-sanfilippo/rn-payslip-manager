import { TouchableOpacity } from "react-native";
import { StyleSheet, useUnistyles } from "react-native-unistyles";
import { Text } from '../Text';

type ButtonProps = {
    title: string;
    onPress: () => void;
}

export const Button = ({ title, onPress }: ButtonProps) => {
    const {theme} = useUnistyles();

    return (
        <TouchableOpacity onPress={onPress} style={styles.container}>
            <Text variant="subheading" color={theme.colors.tertiary}>{title}</Text>
        </TouchableOpacity>
    );
};

const styles = StyleSheet.create(theme => ({
    container: {
        backgroundColor: theme.colors.primary,
        borderRadius: 36,
        paddingHorizontal: 16,
        paddingVertical: 16,
        alignItems: "center",
    },
}))
