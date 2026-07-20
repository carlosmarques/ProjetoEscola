import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import Avatar from './Avatar';
import { colors, spacing, typography } from '../theme/theme';

type Props = {
  schoolName: string;
  notificationCount: number;
  avatarInitials: string;
  avatarColor: string;
  onPressNotifications?: () => void;
  onPressAvatar?: () => void;
};

export default function Header({
  schoolName,
  notificationCount,
  avatarInitials,
  avatarColor,
  onPressNotifications,
  onPressAvatar,
}: Props) {
  return (
    <View style={styles.row}>
      <View style={styles.school}>
        <View style={styles.schoolIcon}>
          <Ionicons name="school-outline" size={20} color={colors.primaryDark} />
        </View>
        <Text style={styles.schoolName}>{schoolName}</Text>
      </View>

      <View style={styles.actions}>
        <TouchableOpacity style={styles.bell} onPress={onPressNotifications} activeOpacity={0.7}>
          <Ionicons name="notifications-outline" size={22} color={colors.text} />
          {notificationCount > 0 && (
            <View style={styles.badge}>
              <Text style={styles.badgeText}>{notificationCount}</Text>
            </View>
          )}
        </TouchableOpacity>
        <TouchableOpacity onPress={onPressAvatar} activeOpacity={0.7}>
          <Avatar initials={avatarInitials} color={avatarColor} size={40} />
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.md,
    paddingBottom: spacing.sm,
  },
  school: {
    flexDirection: 'row',
    alignItems: 'center',
    flexShrink: 1,
  },
  schoolIcon: {
    width: 36,
    height: 36,
    borderRadius: 12,
    backgroundColor: colors.mint,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: spacing.sm,
  },
  schoolName: {
    ...typography.subtitle,
    color: colors.text,
    flexShrink: 1,
  },
  actions: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
  },
  bell: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: colors.card,
    alignItems: 'center',
    justifyContent: 'center',
  },
  badge: {
    position: 'absolute',
    top: -2,
    right: -2,
    minWidth: 16,
    height: 16,
    borderRadius: 8,
    backgroundColor: colors.danger,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 3,
  },
  badgeText: {
    color: colors.textInverse,
    fontSize: 10,
    fontWeight: '700',
  },
});
