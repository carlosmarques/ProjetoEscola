import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import type { RootStackParamList } from './types';
import { colors } from '../theme/theme';
import TabNavigator from './TabNavigator';
import NoticesScreen from '../screens/NoticesScreen';
import MenuScreen from '../screens/MenuScreen';
import AbsenceScreen from '../screens/AbsenceScreen';
import ChatScreen from '../screens/ChatScreen';

const Stack = createNativeStackNavigator<RootStackParamList>();

export default function RootNavigator() {
  return (
    <NavigationContainer>
      <Stack.Navigator
        screenOptions={{
          headerTintColor: colors.text,
          headerStyle: { backgroundColor: colors.background },
          headerShadowVisible: false,
          headerTitleStyle: { fontWeight: '700' },
        }}
      >
        <Stack.Screen name="Tabs" component={TabNavigator} options={{ headerShown: false }} />
        <Stack.Screen name="Recados" component={NoticesScreen} options={{ title: 'Recados Importantes' }} />
        <Stack.Screen name="CardapioSemanal" component={MenuScreen} options={{ title: 'Cardápio Semanal' }} />
        <Stack.Screen name="ComunicarAusencia" component={AbsenceScreen} options={{ title: 'Comunicar Ausência' }} />
        <Stack.Screen name="Chat" component={ChatScreen} options={{ title: 'Conversa' }} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
