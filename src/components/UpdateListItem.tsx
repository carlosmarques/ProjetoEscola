import { View, Text, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors, radius, spacing, typography, shadow } from '../theme/theme';
import type { UpdateItem } from '../data/mockData';

type Props = {
  item: UpdateItem;
};

export default function UpdateListItem({ item }: Props) {
  const isAlert = item.type === 'alert';
  return (
    <View style={styles.card}>
      <View style={[styles.iconWrap, { backgroundColor: item.color }]}>
        <Ionicons
          name={isAlert ? 'alert-circle-outline' : 'image-outline'}
          size={20}
          color={colors.text}
        />
      </View>
      <View style={styles.texts}>
        <Text style={styles.title}>{item.title}</Text>
        {!!item.description && <Text style={styles.description}>{item.description}</Text>}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.card,
    borderRadius: radius.md,
    padding: spacing.md,
    marginBottom: spacing.sm,
    ...shadow,
  },
  iconWrap: {
    width: 44,
    height: 44,
    borderRadius: radius.sm,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: spacing.md,
  },
  texts: {
    flex: 1,
  },
  title: {
    ...typography.body,
    fontWeight: '600',
    color: colors.text,
  },
  description: {
    ...typography.caption,
    color: colors.textMuted,
    marginTop: 2,
  },
});
