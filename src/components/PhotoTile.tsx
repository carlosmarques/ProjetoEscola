import { View, Text, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors, radius, spacing, typography } from '../theme/theme';
import type { PhotoItem } from '../data/mockData';

type Props = {
  photo: PhotoItem;
};

export default function PhotoTile({ photo }: Props) {
  return (
    <View style={styles.wrap}>
      <View style={[styles.thumb, { backgroundColor: photo.color }]}>
        <Ionicons name="image-outline" size={28} color={colors.text} />
      </View>
      <Text style={styles.caption} numberOfLines={1}>
        {photo.caption}
      </Text>
      <Text style={styles.date}>{photo.date}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: {
    flexBasis: '48%',
    marginBottom: spacing.md,
  },
  thumb: {
    aspectRatio: 1,
    borderRadius: radius.md,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: spacing.xs,
  },
  caption: {
    ...typography.body,
    fontWeight: '600',
    color: colors.text,
  },
  date: {
    ...typography.caption,
    color: colors.textMuted,
  },
});
