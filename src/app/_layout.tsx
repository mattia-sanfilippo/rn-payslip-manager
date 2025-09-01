import { ScreenWrapper, Text } from "@/components";
import Ionicons from "@expo/vector-icons/Ionicons";
import {
  DarkTheme,
  DefaultTheme,
  ThemeProvider,
} from "@react-navigation/native";
import { Stack, useRouter } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { UnistylesTheme } from "node_modules/react-native-unistyles/lib/typescript/src/types";
import { TouchableOpacity, useColorScheme } from "react-native";
import "react-native-reanimated";
import { useUnistyles } from "react-native-unistyles";

const HeaderLeft = () => {
  const router = useRouter();

  const goBack = () => {
    router.back();
  };

  return (
    <TouchableOpacity onPress={goBack}>
      <Text variant="subheading">
        <Ionicons name="arrow-back" /> Back
      </Text>
    </TouchableOpacity>
  );
};

const payslipsIndexOptions = { headerShown: false };

const getPayslipDetailOptions = (theme: UnistylesTheme) => ({
  headerLeft: HeaderLeft,
  headerShadowVisible: false,
  headerStyle: { backgroundColor: theme.colors.background },
  headerTitle: '',
});

export default function RootLayout() {
  const colorScheme = useColorScheme();
  const { theme } = useUnistyles();

  const stackScreenOptions = {
    contentStyle: { backgroundColor: theme.colors.background }
  };

  const payslipDetailOptions = getPayslipDetailOptions(theme);

  return (
    <ThemeProvider value={colorScheme === "dark" ? DarkTheme : DefaultTheme}>
      <ScreenWrapper>
        <Stack screenOptions={stackScreenOptions}>
          <Stack.Screen
            name="payslips/index"
            options={payslipsIndexOptions}
          />
          <Stack.Screen 
            name="payslips/[id]/index" 
            options={payslipDetailOptions} 
          />
          <Stack.Screen
            name="payslips/[id]/view-pdf"
            options={payslipDetailOptions}
          />
        </Stack>
        <StatusBar style="auto" />
      </ScreenWrapper>
    </ThemeProvider>
  );
}
