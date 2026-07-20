export type DayStatus = {
  key: 'lunch' | 'sleep' | 'activity';
  label: string;
  icon: 'restaurant-outline' | 'moon-outline' | 'color-palette-outline';
  done: boolean;
  detail: string;
};

export const guardian = {
  name: 'Mariana',
  greeting: 'Olá, Papai/Mamãe!',
  avatarColor: '#F2A93B',
  avatarInitials: 'M',
};

export const school = {
  name: 'Escola Pequenos Passos',
};

export const child = {
  name: 'Pedro',
  age: 4,
  avatarColor: '#4A90C7',
  avatarInitials: 'P',
  class: 'Turma Girassol',
  day: [
    { key: 'lunch', label: 'Almoço', icon: 'restaurant-outline', done: true, detail: 'Comeu tudo: arroz, frango e salada.' },
    { key: 'sleep', label: 'Sono', icon: 'moon-outline', done: true, detail: 'Dormiu das 13h às 14h30.' },
    { key: 'activity', label: 'Atividade', icon: 'color-palette-outline', done: true, detail: 'Pintura em grupo - tema "Outono".' },
  ] as DayStatus[],
};

export type Notice = {
  id: string;
  title: string;
  description: string;
  date: string;
  urgent: boolean;
};

export const notices: Notice[] = [
  {
    id: 'n1',
    title: 'Reunião de Pais e Mestres',
    description: 'Reunião geral no salão principal para apresentação do plano do 2º trimestre.',
    date: '18/10 às 18h',
    urgent: true,
  },
  {
    id: 'n2',
    title: 'Trazer garrafa de água',
    description: 'Pedimos que todas as crianças tragam garrafa de água identificada a partir de segunda.',
    date: '20/10',
    urgent: false,
  },
  {
    id: 'n3',
    title: 'Campanha do agasalho',
    description: 'Doações de roupas de inverno podem ser entregues na secretaria até sexta-feira.',
    date: '24/10',
    urgent: false,
  },
];

export type AgendaEvent = {
  id: string;
  day: string;
  date: string;
  title: string;
  time: string;
};

export const weeklyAgenda: AgendaEvent[] = [
  { id: 'e1', day: 'Segunda', date: '20/10', title: 'Aula de Música', time: '09h00' },
  { id: 'e2', day: 'Terça', date: '21/10', title: 'Educação Física', time: '10h30' },
  { id: 'e3', day: 'Quarta', date: '22/10', title: 'Passeio ao Parque', time: '09h00' },
  { id: 'e4', day: 'Quinta', date: '23/10', title: 'Contação de Histórias', time: '14h00' },
  { id: 'e5', day: 'Sexta', date: '24/10', title: 'Festa da Família', time: '16h00' },
];

export type PhotoItem = {
  id: string;
  caption: string;
  date: string;
  color: string;
};

export const photos: PhotoItem[] = [
  { id: 'p1', caption: 'Pintura em grupo', date: 'Hoje', color: '#FFD3B0' },
  { id: 'p2', caption: 'Hora do lanche', date: 'Hoje', color: '#CFE6FB' },
  { id: 'p3', caption: 'Brincadeira no pátio', date: 'Ontem', color: '#DDF2C8' },
  { id: 'p4', caption: 'Aula de música', date: 'Ontem', color: '#FBD8E4' },
  { id: 'p5', caption: 'Passeio ao jardim', date: '17/10', color: '#E3D8FB' },
  { id: 'p6', caption: 'Ensaio da festa', date: '16/10', color: '#FFE4A3' },
];

export type WeeklyMenuDay = {
  day: string;
  lunch: string;
  snack: string;
};

export const weeklyMenu: WeeklyMenuDay[] = [
  { day: 'Segunda', lunch: 'Arroz, feijão, frango grelhado e salada', snack: 'Fruta + suco natural' },
  { day: 'Terça', lunch: 'Macarrão ao sugo com legumes', snack: 'Iogurte com granola' },
  { day: 'Quarta', lunch: 'Purê de batata, peixe assado e brócolis', snack: 'Bolo caseiro' },
  { day: 'Quinta', lunch: 'Feijoada light e arroz branco', snack: 'Fruta da estação' },
  { day: 'Sexta', lunch: 'Risoto de legumes', snack: 'Sanduíche natural' },
];

export type Message = {
  id: string;
  fromMe: boolean;
  text: string;
  time: string;
};

export type Conversation = {
  id: string;
  teacherName: string;
  subject: string;
  avatarColor: string;
  avatarInitials: string;
  unread: number;
  lastMessage: string;
  lastTime: string;
  messages: Message[];
};

export const conversations: Conversation[] = [
  {
    id: 'c1',
    teacherName: 'Profa. Carla',
    subject: 'Turma Girassol',
    avatarColor: '#8B6BD1',
    avatarInitials: 'C',
    unread: 1,
    lastMessage: 'Pedro teve um ótimo dia hoje! 😊',
    lastTime: '14:32',
    messages: [
      { id: 'm1', fromMe: false, text: 'Bom dia, Mariana! Só passando para avisar que o Pedro comeu muito bem hoje.', time: '11:02' },
      { id: 'm2', fromMe: true, text: 'Que ótimo, obrigada por avisar!', time: '11:10' },
      { id: 'm3', fromMe: false, text: 'Pedro teve um ótimo dia hoje! 😊', time: '14:32' },
    ],
  },
  {
    id: 'c2',
    teacherName: 'Secretaria',
    subject: 'Escola Pequenos Passos',
    avatarColor: '#4A90C7',
    avatarInitials: 'S',
    unread: 0,
    lastMessage: 'Lembrete: reunião de pais dia 18/10.',
    lastTime: 'Ontem',
    messages: [
      { id: 'm4', fromMe: false, text: 'Lembrete: reunião de pais dia 18/10 às 18h no salão principal.', time: 'Ontem' },
    ],
  },
];

export type UpdateItem = {
  id: string;
  type: 'event' | 'alert';
  title: string;
  description: string;
  color: string;
};

export const updates: UpdateItem[] = [
  {
    id: 'u1',
    type: 'event',
    title: 'Festa da Família no Sábado!',
    description: 'Detalhes na Agenda.',
    color: '#FBD8E4',
  },
  {
    id: 'u2',
    type: 'alert',
    title: 'Reunião de Pais e Mestres: 18/10 às 18h.',
    description: '',
    color: '#FFE4A3',
  },
];
