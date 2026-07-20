import { View, Text, StyleSheet, FlatList } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { colors, radius, spacing, typography, shadow } from '../theme/theme';
import { weeklyMenu } from '../data/mockData';

export default function MenuScreen() {
  return (
    <SafeAreaView style={styles.safe} edges={['bottom']}>
      <FlatList
        data={weeklyMenu}
        keyExtractor={(item) => item.day}
        contentContainerStyle={styles.list}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <Text style={styles.day}>{item.day}</Text>
            <View style={styles.mealRow}>
              <Ionicons name="restaurant-outline" size={16} color={colors.greenDark} style={styles.mealIcon} />
              <Text style={styles.mealText}>{item.lunch}</Text>
            </View>
            <View style={styles.mealRow}>
              <Ionicons name="cafe-outline" size={16} color={colors.orangeDark} style={styles.mealIcon} />
              <Text style={styles.mealText}>{item.snack}</Text>
            </View>
          </View>
        )}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: colors.background,
  },
  list: {
    padding: spacing.lg,
  },
  card: {
    backgroundColor: colors.card,
    borderRadius: radius.md,
    padding: spacing.md,
    marginBottom: spacing.md,
    ...shadow,
  },
  day: {
    ...typography.title,
    fontSize: 15,
    color: colors.text,
    marginBottom: spacing.sm,
  },
  mealRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginTop: 4,
  },
  mealIcon: {
    marginRight: spacing.sm,
    marginTop: 2,
  },
  mealText: {
    ...typography.body,
    color: colors.textMuted,
    flex: 1,
  },
});
