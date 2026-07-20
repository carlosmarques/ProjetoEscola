import { View, Text, StyleSheet, FlatList, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import type { RootStackParamList } from '../navigation/types';
import Avatar from '../components/Avatar';
import { colors, radius, spacing, typography, shadow } from '../theme/theme';
import { conversations } from '../data/mockData';

export default function MessagesScreen() {
  const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList>>();

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <Text style={styles.header}>Mensagens</Text>
      <FlatList
        data={conversations}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.list}
        renderItem={({ item }) => (
          <TouchableOpacity
            style={styles.row}
            activeOpacity={0.8}
            onPress={() => navigation.navigate('Chat', { conversationId: item.id })}
          >
            <Avatar initials={item.avatarInitials} color={item.avatarColor} size={48} />
            <View style={styles.texts}>
              <View style={styles.topLine}>
                <Text style={styles.name}>{item.teacherName}</Text>
                <Text style={styles.time}>{item.lastTime}</Text>
              </View>
              <Text style={styles.subject}>{item.subject}</Text>
              <Text style={styles.lastMessage} numberOfLines={1}>
                {item.lastMessage}
              </Text>
            </View>
            {item.unread > 0 && (
              <View style={styles.unreadBadge}>
                <Text style={styles.unreadText}>{item.unread}</Text>
              </View>
            )}
          </TouchableOpacity>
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
  header: {
    ...typography.greeting,
    color: colors.text,
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.sm,
    paddingBottom: spacing.md,
  },
  list: {
    paddingHorizontal: spacing.lg,
    paddingBottom: spacing.xl,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.card,
    borderRadius: radius.md,
    padding: spacing.md,
    marginBottom: spacing.sm,
    ...shadow,
  },
  texts: {
    flex: 1,
    marginLeft: spacing.md,
  },
  topLine: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  name: {
    ...typography.body,
    fontWeight: '700',
    color: colors.text,
  },
  time: {
    ...typography.caption,
    color: colors.textMuted,
  },
  subject: {
    ...typography.caption,
    color: colors.textMuted,
    marginTop: 2,
  },
  lastMessage: {
    ...typography.body,
    color: colors.textMuted,
    marginTop: 4,
  },
  unreadBadge: {
    minWidth: 22,
    height: 22,
    borderRadius: 11,
    backgroundColor: colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
    marginLeft: spacing.sm,
    paddingHorizontal: 4,
  },
  unreadText: {
    color: colors.textInverse,
    fontSize: 12,
    fontWeight: '700',
  },
});
