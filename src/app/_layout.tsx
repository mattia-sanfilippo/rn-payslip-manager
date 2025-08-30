import { ScreenWrapper } from "@/components";
import {
  DarkTheme,
  DefaultTheme,
  ThemeProvider,
} from "@react-navigation/native";
import { Stack } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { useColorScheme } from "react-native";
import "react-native-reanimated";
import { useUnistyles } from "react-native-unistyles";

export default function RootLayout() {
  const colorScheme = useColorScheme();
  const { theme } = useUnistyles();

  return (
    <ThemeProvider value={colorScheme === "dark" ? DarkTheme : DefaultTheme}>
      <ScreenWrapper>
        <Stack screenOptions={{contentStyle: {backgroundColor: theme.colors.background}}}>
          <Stack.Screen
            name="payslips/index"
            options={{ headerShown: false }}
          />
          <Stack.Screen name="payslips/[id]" options={{ headerShown: false }} />
        </Stack>
        <StatusBar style="auto" />
      </ScreenWrapper>
    </ThemeProvider>
  );
}
