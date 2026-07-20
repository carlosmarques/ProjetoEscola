import { View, Text, StyleSheet, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import type { CompositeNavigationProp } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import type { BottomTabNavigationProp } from '@react-navigation/bottom-tabs';
import type { RootStackParamList, TabParamList } from '../navigation/types';
import Header from '../components/Header';
import DayStatusCard from '../components/DayStatusCard';
import FeatureGridCard from '../components/FeatureGridCard';
import UpdateListItem from '../components/UpdateListItem';
import SectionTitle from '../components/SectionTitle';
import { colors, spacing, typography } from '../theme/theme';
import { guardian, school, child, notices, conversations, updates } from '../data/mockData';

type Nav = CompositeNavigationProp<
  BottomTabNavigationProp<TabParamList, 'Home'>,
  NativeStackNavigationProp<RootStackParamList>
>;

export default function HomeScreen() {
  const navigation = useNavigation<Nav>();
  const teacherConversation = conversations[0];

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>
        <Header
          schoolName={school.name}
          notificationCount={notices.length}
          avatarInitials={guardian.avatarInitials}
          avatarColor={guardian.avatarColor}
          onPressNotifications={() => navigation.navigate('Recados')}
        />

        <View style={styles.content}>
          <Text style={styles.greeting}>{guardian.greeting} 👋</Text>
          <Text style={styles.welcome}>Bem-vinda, {guardian.name}!</Text>

          <View style={{ marginTop: spacing.lg }}>
            <DayStatusCard
              childName={child.name}
              childAge={child.age}
              avatarInitials={child.avatarInitials}
              avatarColor={child.avatarColor}
              day={child.day}
            />
          </View>

          <View style={styles.grid}>
            <FeatureGridCard
              icon="megaphone-outline"
              iconBg={colors.yellow}
              iconColor={colors.yellowDark}
              title="Recados Importantes"
              subtitle={`${notices.length} Avisos`}
              onPress={() => navigation.navigate('Recados')}
            />
            <FeatureGridCard
              icon="calendar-outline"
              iconBg={colors.blue}
              iconColor={colors.blueDark}
              title="Agenda Semanal"
              subtitle="Eventos & Datas"
              onPress={() => navigation.navigate('Tabs', { screen: 'Calendario' })}
            />
            <FeatureGridCard
              icon="images-outline"
              iconBg={colors.orange}
              iconColor={colors.orangeDark}
              title="Álbum de Fotos"
              subtitle="Momentos de Hoje"
              onPress={() => navigation.navigate('Tabs', { screen: 'Fotos' })}
            />
            <FeatureGridCard
              icon="close-circle-outline"
              iconBg={colors.pink}
              iconColor={colors.pinkDark}
              title="Comunicar Ausência"
              subtitle=" "
              onPress={() => navigation.navigate('ComunicarAusencia')}
            />
            <FeatureGridCard
              icon="restaurant-outline"
              iconBg={colors.green}
              iconColor={colors.greenDark}
              title="Cardápio Semanal"
              subtitle="Ver Menu"
              onPress={() => navigation.navigate('CardapioSemanal')}
            />
            <FeatureGridCard
              icon="chatbubble-ellipses-outline"
              iconBg={colors.purple}
              iconColor={colors.purpleDark}
              title="Mensagens"
              subtitle={`${teacherConversation.teacherName}, ${teacherConversation.unread} Nova`}
              onPress={() => navigation.navigate('Chat', { conversationId: teacherConversation.id })}
            />
          </View>

          <SectionTitle title="Últimas Atualizações" icon="heart" />
          {updates.map((item) => (
            <UpdateListItem key={item.id} item={item} />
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
    paddingBottom: spacing.xxl,
  },
  content: {
    paddingHorizontal: spacing.lg,
  },
  greeting: {
    ...typography.greeting,
    color: colors.text,
    marginTop: spacing.sm,
  },
  welcome: {
    ...typography.body,
    color: colors.textMuted,
    marginTop: 2,
    marginBottom: spacing.md,
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    marginTop: spacing.xl,
  },
});
