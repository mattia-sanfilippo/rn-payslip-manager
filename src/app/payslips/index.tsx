import { Header, PayslipItem, ScreenWrapper } from "@/components";
import { usePayslips } from "@/state";
import { Payslip } from "@/types";
import { useRouter } from "expo-router";
import { useCallback } from "react";
import { FlatList, View } from "react-native";
import { StyleSheet } from "react-native-unistyles";

const Separator = () => {
  return <View style={styles.separator} />;
}

const HeaderComponent = () => <Header title="Payslips" icon="document-text-outline" />;

const keyExtractor = (item: Payslip) => item.id;

export default function PayslipList() {
  const payslips = usePayslips();
  const router = useRouter();

  const renderItem = useCallback(({ item }: { item: Payslip }) => {
    const handlePress = () => router.push(`/payslips/${item.id}`);

    return <PayslipItem onPress={handlePress} {...item} />;
  }, [router]);

  return (
    <ScreenWrapper>
        <FlatList
          data={payslips}
          contentContainerStyle={styles.container}
          renderItem={renderItem}
          ListHeaderComponent={HeaderComponent}
          keyExtractor={keyExtractor}
          ItemSeparatorComponent={Separator}
        />
    </ScreenWrapper>
  );
}

const styles = StyleSheet.create(theme => ({
  container: {
    borderRadius: theme.sizes.large,
    backgroundColor: theme.colors.tertiary,
    padding: theme.spacing.large,
  },
  separator: {
    height: theme.spacing.large,
  },
}));