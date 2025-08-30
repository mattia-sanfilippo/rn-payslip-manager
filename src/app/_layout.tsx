import { ScreenWrapper } from "@/components";
import { EncodeSans_400Regular, EncodeSans_500Medium, EncodeSans_700Bold } from "@expo-google-fonts/encode-sans";
import { Inter_400Regular, Inter_500Medium, Inter_700Bold } from "@expo-google-fonts/inter";
import {
  DarkTheme,
  DefaultTheme,
  ThemeProvider,
} from "@react-navigation/native";
import { useFonts } from "expo-font";
import { SplashScreen, Stack } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { useEffect } from "react";
import { useColorScheme } from "react-native";
import "react-native-reanimated";
import { useUnistyles } from "react-native-unistyles";

export default function RootLayout() {
  const colorScheme = useColorScheme();
  const { theme } = useUnistyles();

  const [fontsLoaded, fontsLoadingError] = useFonts({
    Inter_400Regular,
    Inter_500Medium,
    Inter_700Bold,
    EncodeSans_400Regular,
    EncodeSans_500Medium,
    EncodeSans_700Bold,
  });

  useEffect(() => {
    if (fontsLoaded || fontsLoadingError) {
      SplashScreen.hideAsync();
    }
  }, [fontsLoaded, fontsLoadingError]);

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
