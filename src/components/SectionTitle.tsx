import { View, Text, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors, spacing, typography } from '../theme/theme';

type Props = {
  title: string;
  icon?: keyof typeof Ionicons.glyphMap;
};

export default function SectionTitle({ title, icon }: Props) {
  return (
    <View style={styles.row}>
      {icon && <Ionicons name={icon} size={18} color={colors.primaryDark} style={styles.icon} />}
      <Text style={styles.text}>{title}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: spacing.md,
  },
  icon: {
    marginRight: spacing.xs,
  },
  text: {
    ...typography.title,
    color: colors.text,
  },
});
