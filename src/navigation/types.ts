import type { NavigatorScreenParams } from '@react-navigation/native';

export type TabParamList = {
  Home: undefined;
  Mensagens: undefined;
  Calendario: undefined;
  Fotos: undefined;
  Perfil: undefined;
};

export type RootStackParamList = {
  Tabs: NavigatorScreenParams<TabParamList>;
  Recados: undefined;
  CardapioSemanal: undefined;
  ComunicarAusencia: undefined;
  Chat: { conversationId: string };
};
