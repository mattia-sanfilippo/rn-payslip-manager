import Ionicons from "@expo/vector-icons/Ionicons";
import { View } from "react-native";
import { StyleSheet, useUnistyles } from "react-native-unistyles";
import { Text } from "../Text";

type HeaderProps = {
    icon: keyof typeof Ionicons.glyphMap;
    title: string;
};

export const Header = ({ icon, title }: HeaderProps) => {
  const { theme } = useUnistyles();
  return (
    <View style={styles.container}>
      <Ionicons name={icon} size={theme.fontSizes.extraExtraLarge} color={theme.colors.primary} />
      <Text variant="heading">{title}</Text>
    </View>
  );
};

const styles = StyleSheet.create(theme => ({
  container: {
    flexDirection: "row",
    alignItems: "center",
    gap: theme.spacing.small,
    paddingVertical: theme.spacing.small,
  },
}));
