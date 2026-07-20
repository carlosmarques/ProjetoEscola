import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import Avatar from '../components/Avatar';
import { colors, radius, spacing, typography, shadow } from '../theme/theme';
import { guardian, child } from '../data/mockData';

const SETTINGS: { icon: keyof typeof Ionicons.glyphMap; label: string }[] = [
  { icon: 'person-outline', label: 'Dados do Encarregado de Educação' },
  { icon: 'people-outline', label: 'Meus Filhos' },
  { icon: 'notifications-outline', label: 'Notificações' },
  { icon: 'lock-closed-outline', label: 'Privacidade e Segurança' },
  { icon: 'help-circle-outline', label: 'Ajuda e Suporte' },
  { icon: 'log-out-outline', label: 'Terminar Sessão' },
];

export default function ProfileScreen() {
  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>
        <Text style={styles.header}>Perfil</Text>

        <View style={styles.profileCard}>
          <Avatar initials={guardian.avatarInitials} color={guardian.avatarColor} size={64} />
          <Text style={styles.name}>{guardian.name}</Text>
          <Text style={styles.role}>Encarregada de Educação</Text>
        </View>

        <View style={styles.childCard}>
          <Avatar initials={child.avatarInitials} color={child.avatarColor} size={44} />
          <View style={styles.childTexts}>
            <Text style={styles.childName}>{child.name}</Text>
            <Text style={styles.childClass}>
              {child.class} · {child.age} anos
            </Text>
          </View>
        </View>

        <View style={styles.settingsCard}>
          {SETTINGS.map((item, index) => (
            <TouchableOpacity
              key={item.label}
              style={[styles.settingRow, index === SETTINGS.length - 1 && styles.noBorder]}
              activeOpacity={0.7}
            >
              <Ionicons name={item.icon} size={20} color={colors.textMuted} style={styles.settingIcon} />
              <Text style={styles.settingLabel}>{item.label}</Text>
              <Ionicons name="chevron-forward" size={18} color={colors.textMuted} />
            </TouchableOpacity>
          ))}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: colors.background,
  },
  scroll: {
    paddingHorizontal: spacing.lg,
    paddingBottom: spacing.xl,
  },
  header: {
    ...typography.greeting,
    color: colors.text,
    paddingTop: spacing.sm,
    paddingBottom: spacing.md,
  },
  profileCard: {
    alignItems: 'center',
    backgroundColor: colors.card,
    borderRadius: radius.lg,
    paddingVertical: spacing.xl,
    marginBottom: spacing.md,
    ...shadow,
  },
  name: {
    ...typography.title,
    color: colors.text,
    marginTop: spacing.sm,
  },
  role: {
    ...typography.caption,
    color: colors.textMuted,
    marginTop: 2,
  },
  childCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.card,
    borderRadius: radius.md,
    padding: spacing.md,
    marginBottom: spacing.lg,
    ...shadow,
  },
  childTexts: {
    marginLeft: spacing.md,
  },
  childName: {
    ...typography.body,
    fontWeight: '700',
    color: colors.text,
  },
  childClass: {
    ...typography.caption,
    color: colors.textMuted,
    marginTop: 2,
  },
  settingsCard: {
    backgroundColor: colors.card,
    borderRadius: radius.md,
    ...shadow,
  },
  settingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  noBorder: {
    borderBottomWidth: 0,
  },
  settingIcon: {
    marginRight: spacing.md,
  },
  settingLabel: {
    ...typography.body,
    color: colors.text,
    flex: 1,
  },
});
