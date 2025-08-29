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

export default function RootLayout() {
  const colorScheme = useColorScheme();

  return (
    <ThemeProvider value={colorScheme === "dark" ? DarkTheme : DefaultTheme}>
      <ScreenWrapper>
        <Stack screenOptions={{contentStyle: {backgroundColor: "#f5f4f0"}}}>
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
