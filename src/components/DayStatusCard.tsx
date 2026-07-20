import { View, Text, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import Avatar from './Avatar';
import { colors, radius, spacing, typography, shadow } from '../theme/theme';
import type { DayStatus } from '../data/mockData';

type Props = {
  childName: string;
  childAge: number;
  avatarInitials: string;
  avatarColor: string;
  day: DayStatus[];
};

export default function DayStatusCard({ childName, childAge, avatarInitials, avatarColor, day }: Props) {
  return (
    <View style={styles.card}>
      <View style={styles.header}>
        <Avatar initials={avatarInitials} color={avatarColor} size={56} />
        <Text style={styles.title}>
          O Dia de {childName} ({childAge} anos)
        </Text>
      </View>

      <View style={styles.list}>
        {day.map((item) => (
          <View key={item.key} style={styles.row}>
            <View style={styles.rowLeft}>
              <Ionicons name={item.icon} size={18} color={colors.textMuted} style={styles.rowIcon} />
              <Text style={styles.rowLabel}>{item.label}</Text>
            </View>
            <View style={[styles.check, item.done ? styles.checkDone : styles.checkPending]}>
              <Ionicons
                name={item.done ? 'checkmark' : 'time-outline'}
                size={14}
                color={item.done ? colors.success : colors.textMuted}
              />
            </View>
          </View>
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.card,
    borderRadius: radius.lg,
    padding: spacing.lg,
    ...shadow,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: spacing.md,
  },
  title: {
    ...typography.title,
    color: colors.text,
    marginLeft: spacing.md,
    flexShrink: 1,
  },
  list: {
    gap: spacing.sm,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: spacing.xs,
  },
  rowLeft: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  rowIcon: {
    marginRight: spacing.sm,
  },
  rowLabel: {
    ...typography.body,
    color: colors.text,
  },
  check: {
    width: 24,
    height: 24,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  checkDone: {
    backgroundColor: '#E4F6EC',
  },
  checkPending: {
    backgroundColor: colors.background,
  },
});
