import { Text as RNText, TextProps as RNTextProps } from "react-native";
import { StyleSheet } from "react-native-unistyles";

type TextProps = RNTextProps & {
  variant: "body" | "heading" | "subheading";
  color?: string;
};

export const Text = ({ variant, color, ...props }: TextProps) => {
  return <RNText {...props} style={[styles.text, styles[variant], { color }]} />;
};

const styles = StyleSheet.create(theme => ({
  text: {
    color: theme.colors.primary,
  },
  body: {
    fontSize: theme.fontSizes.small,
    fontFamily: theme.fonts.inter.regular,
  },
  bodyMedium: {
    fontSize: theme.fontSizes.medium,
    fontFamily: theme.fonts.inter.medium,
  },
  heading: {
    fontSize: theme.fontSizes.extraLarge,
    fontFamily: theme.fonts.encodeSans.bold,
  },
  subheading: {
    fontSize: theme.fontSizes.medium,
    fontFamily: theme.fonts.encodeSans.medium,
  },
}));
