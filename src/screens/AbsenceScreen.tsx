import { useState } from 'react';
import { View, Text, StyleSheet, TextInput, TouchableOpacity, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { colors, radius, spacing, typography, shadow } from '../theme/theme';

const DATE_OPTIONS = ['Hoje', 'Amanhã', 'Outra data'];
const REASON_OPTIONS = ['Doença', 'Consulta médica', 'Viagem em família', 'Outro'];

export default function AbsenceScreen() {
  const [selectedDate, setSelectedDate] = useState(DATE_OPTIONS[0]);
  const [selectedReason, setSelectedReason] = useState(REASON_OPTIONS[0]);
  const [notes, setNotes] = useState('');
  const [submitted, setSubmitted] = useState(false);

  if (submitted) {
    return (
      <SafeAreaView style={styles.safe} edges={['bottom']}>
        <View style={styles.successWrap}>
          <View style={styles.successIcon}>
            <Ionicons name="checkmark-circle" size={56} color={colors.success} />
          </View>
          <Text style={styles.successTitle}>Ausência comunicada!</Text>
          <Text style={styles.successText}>
            A escola foi informada sobre a ausência em {selectedDate.toLowerCase()}.
          </Text>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.safe} edges={['bottom']}>
      <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>
        <Text style={styles.label}>Data da ausência</Text>
        <View style={styles.chipsRow}>
          {DATE_OPTIONS.map((option) => (
            <TouchableOpacity
              key={option}
              style={[styles.chip, selectedDate === option && styles.chipSelected]}
              onPress={() => setSelectedDate(option)}
              activeOpacity={0.8}
            >
              <Text style={[styles.chipText, selectedDate === option && styles.chipTextSelected]}>
                {option}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        <Text style={styles.label}>Motivo</Text>
        <View style={styles.chipsRow}>
          {REASON_OPTIONS.map((option) => (
            <TouchableOpacity
              key={option}
              style={[styles.chip, selectedReason === option && styles.chipSelected]}
              onPress={() => setSelectedReason(option)}
              activeOpacity={0.8}
            >
              <Text style={[styles.chipText, selectedReason === option && styles.chipTextSelected]}>
                {option}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        <Text style={styles.label}>Observações (opcional)</Text>
        <TextInput
          style={styles.textArea}
          placeholder="Escreva alguma informação adicional..."
          placeholderTextColor={colors.textMuted}
          value={notes}
          onChangeText={setNotes}
          multiline
          numberOfLines={4}
        />

        <TouchableOpacity style={styles.submitButton} activeOpacity={0.85} onPress={() => setSubmitted(true)}>
          <Text style={styles.submitText}>Comunicar Ausência</Text>
        </TouchableOpacity>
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
    padding: spacing.lg,
    paddingBottom: spacing.xxl,
  },
  label: {
    ...typography.body,
    fontWeight: '700',
    color: colors.text,
    marginBottom: spacing.sm,
    marginTop: spacing.lg,
  },
  chipsRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.sm,
  },
  chip: {
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    borderRadius: radius.pill,
    backgroundColor: colors.card,
    borderWidth: 1,
    borderColor: colors.border,
  },
  chipSelected: {
    backgroundColor: colors.primary,
    borderColor: colors.primary,
  },
  chipText: {
    ...typography.caption,
    color: colors.text,
  },
  chipTextSelected: {
    color: colors.textInverse,
  },
  textArea: {
    backgroundColor: colors.card,
    borderRadius: radius.md,
    borderWidth: 1,
    borderColor: colors.border,
    padding: spacing.md,
    minHeight: 100,
    textAlignVertical: 'top',
    ...typography.body,
    color: colors.text,
  },
  submitButton: {
    backgroundColor: colors.primary,
    borderRadius: radius.pill,
    paddingVertical: spacing.md,
    alignItems: 'center',
    marginTop: spacing.xl,
    ...shadow,
  },
  submitText: {
    ...typography.body,
    fontWeight: '700',
    color: colors.textInverse,
  },
  successWrap: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: spacing.xl,
  },
  successIcon: {
    marginBottom: spacing.lg,
  },
  successTitle: {
    ...typography.greeting,
    color: colors.text,
    marginBottom: spacing.sm,
  },
  successText: {
    ...typography.body,
    color: colors.textMuted,
    textAlign: 'center',
  },
});
