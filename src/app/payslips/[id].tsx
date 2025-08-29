import { useLocalSearchParams } from "expo-router";
import { Text, View } from "react-native";

export default function PayslipDetails() {
  const { id } = useLocalSearchParams();

  return (
    <View>
      <Text>Payslip Details for ID: {id}</Text>
    </View>
  );
}
