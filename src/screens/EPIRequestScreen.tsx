import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  StatusBar,
  Alert,
  KeyboardAvoidingView,
  Platform,
  TextInput as RawTextInput,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { colors, gradients, typography, spacing, borderRadius } from '../theme';
import { Input } from '../components/Input';
import { Button } from '../components/Button';

interface EPIRequestScreenProps {
  onGoBack: () => void;
}

interface EPIItem {
  id: string;
  name: string;
  quantity: string;
}

export const EPIRequestScreen: React.FC<EPIRequestScreenProps> = ({ onGoBack }) => {
  const [epiItems, setEpiItems] = useState<EPIItem[]>([
    { id: '1', name: '', quantity: '' },
  ]);
  const [motivo, setMotivo] = useState('');
  const [motivoFocused, setMotivoFocused] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [loading, setLoading] = useState(false);

  const addItem = () => {
    setEpiItems(prev => [
      ...prev,
      { id: String(Date.now()), name: '', quantity: '' },
    ]);
  };

  const removeItem = (id: string) => {
    if (epiItems.length <= 1) return;
    setEpiItems(prev => prev.filter(item => item.id !== id));
    setErrors(prev => {
      const next = { ...prev };
      delete next[`name_${id}`];
      delete next[`qty_${id}`];
      return next;
    });
  };

  const updateItem = (id: string, field: 'name' | 'quantity', value: string) => {
    setEpiItems(prev =>
      prev.map(item => (item.id === id ? { ...item, [field]: value } : item)),
    );
    if (value.trim()) {
      setErrors(prev => {
        const next = { ...prev };
        delete next[`${field === 'name' ? 'name' : 'qty'}_${id}`];
        return next;
      });
    }
  };

  const validate = (): boolean => {
    const newErrors: Record<string, string> = {};

    epiItems.forEach(item => {
      if (!item.name.trim()) {
        newErrors[`name_${item.id}`] = 'Informe o EPI';
      }
      if (!item.quantity.trim()) {
        newErrors[`qty_${item.id}`] = 'Informe a quantidade';
      } else if (isNaN(Number(item.quantity)) || Number(item.quantity) <= 0) {
        newErrors[`qty_${item.id}`] = 'Quantidade inválida';
      }
    });

    if (!motivo.trim()) {
      newErrors.motivo = 'Informe o motivo da solicitação';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = () => {
    if (!validate()) return;

    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      Alert.alert(
        'Solicitação Enviada',
        'Sua solicitação de EPI foi enviada com sucesso e será analisada pela equipe responsável.',
        [{ text: 'OK', onPress: onGoBack }],
      );
    }, 1500);
  };

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor={colors.backgroundSecondary} />

      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity style={styles.backBtn} onPress={onGoBack}>
          <Ionicons name="arrow-back" size={22} color={colors.textPrimary} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Solicitar EPI</Text>
        <View style={styles.headerRight} />
      </View>

      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >
        <ScrollView
          style={styles.content}
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
          keyboardShouldPersistTaps="handled"
        >
          {/* Info Card */}
          <LinearGradient colors={gradients.card} style={styles.infoCard}>
            <View style={styles.infoIconContainer}>
              <Ionicons name="shield-checkmark-outline" size={24} color={colors.primary} />
            </View>
            <View style={styles.infoTextContainer}>
              <Text style={styles.infoTitle}>Equipamento de Proteção Individual</Text>
              <Text style={styles.infoSubtitle}>
                Preencha os dados abaixo para solicitar seus EPIs
              </Text>
            </View>
          </LinearGradient>

          {/* EPI Items */}
          <Text style={styles.sectionTitle}>Itens Solicitados</Text>

          {epiItems.map((item, index) => (
            <View key={item.id} style={styles.itemCard}>
              <View style={styles.itemHeader}>
                <View style={styles.itemBadge}>
                  <Text style={styles.itemBadgeText}>{index + 1}</Text>
                </View>
                <Text style={styles.itemLabel}>Item {index + 1}</Text>
                {epiItems.length > 1 && (
                  <TouchableOpacity
                    style={styles.removeBtn}
                    onPress={() => removeItem(item.id)}
                  >
                    <Ionicons name="trash-outline" size={18} color={colors.error} />
                  </TouchableOpacity>
                )}
              </View>

              <Input
                label="EPI"
                placeholder="Ex: Capacete, Luva, Óculos..."
                value={item.name}
                onChangeText={value => updateItem(item.id, 'name', value)}
                leftIcon="shield-outline"
                error={errors[`name_${item.id}`]}
                autoCapitalize="sentences"
              />

              <Input
                label="Quantidade"
                placeholder="Ex: 2"
                value={item.quantity}
                onChangeText={value => updateItem(item.id, 'quantity', value)}
                leftIcon="layers-outline"
                keyboardType="numeric"
                error={errors[`qty_${item.id}`]}
              />
            </View>
          ))}

          <TouchableOpacity style={styles.addItemBtn} onPress={addItem} activeOpacity={0.7}>
            <Ionicons name="add-circle-outline" size={20} color={colors.primary} />
            <Text style={styles.addItemText}>Adicionar outro item</Text>
          </TouchableOpacity>

          {/* Motivo */}
          <Text style={styles.sectionTitle}>Motivo</Text>

          <View style={styles.itemCard}>
            <Text
              style={[
                styles.textAreaLabel,
                motivoFocused && { color: colors.primary },
              ]}
            >
              MOTIVO DA SOLICITAÇÃO
            </Text>
            <View
              style={[
                styles.textAreaContainer,
                {
                  borderColor: errors.motivo
                    ? colors.error
                    : motivoFocused
                    ? colors.primary
                    : colors.border,
                },
              ]}
            >
              <Ionicons
                name="document-text-outline"
                size={20}
                color={motivoFocused ? colors.primary : colors.textTertiary}
                style={styles.textAreaIcon}
              />
              <RawTextInput
                style={styles.textAreaInput}
                placeholder="Descreva o motivo da solicitação..."
                placeholderTextColor={colors.textTertiary}
                value={motivo}
                onChangeText={text => {
                  setMotivo(text);
                  if (text.trim() && errors.motivo) {
                    setErrors(prev => {
                      const next = { ...prev };
                      delete next.motivo;
                      return next;
                    });
                  }
                }}
                multiline
                numberOfLines={4}
                textAlignVertical="top"
                onFocus={() => setMotivoFocused(true)}
                onBlur={() => setMotivoFocused(false)}
              />
            </View>
            {errors.motivo && (
              <View style={styles.errorRow}>
                <Ionicons name="alert-circle" size={14} color={colors.error} />
                <Text style={styles.errorText}>{errors.motivo}</Text>
              </View>
            )}
          </View>

          {/* Submit */}
          <View style={styles.submitContainer}>
            <Button
              title="Enviar Solicitação"
              onPress={handleSubmit}
              icon="send-outline"
              fullWidth
              size="large"
              loading={loading}
            />
            <Button
              title="Cancelar"
              onPress={onGoBack}
              variant="ghost"
              fullWidth
              style={{ marginTop: spacing.md }}
            />
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: spacing.xl,
    paddingTop: 56,
    paddingBottom: spacing.lg,
    backgroundColor: colors.backgroundSecondary,
  },
  backBtn: {
    width: 42,
    height: 42,
    borderRadius: borderRadius.md,
    backgroundColor: colors.surface,
    justifyContent: 'center',
    alignItems: 'center',
  },
  headerTitle: {
    ...typography.h3,
    color: colors.textPrimary,
  },
  headerRight: {
    width: 42,
  },
  content: {
    flex: 1,
  },
  scrollContent: {
    padding: spacing.xl,
    paddingBottom: 40,
  },
  infoCard: {
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: borderRadius.lg,
    padding: spacing.lg,
    borderWidth: 1,
    borderColor: colors.border,
    marginBottom: spacing.xxl,
  },
  infoIconContainer: {
    width: 48,
    height: 48,
    borderRadius: borderRadius.md,
    backgroundColor: `${colors.primary}20`,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: spacing.lg,
  },
  infoTextContainer: {
    flex: 1,
  },
  infoTitle: {
    ...typography.h4,
    color: colors.textPrimary,
    marginBottom: spacing.xs,
  },
  infoSubtitle: {
    ...typography.bodySmall,
    color: colors.textSecondary,
  },
  sectionTitle: {
    ...typography.h3,
    color: colors.textPrimary,
    marginBottom: spacing.lg,
  },
  itemCard: {
    backgroundColor: colors.surface,
    borderRadius: borderRadius.lg,
    padding: spacing.lg,
    borderWidth: 1,
    borderColor: colors.border,
    marginBottom: spacing.md,
  },
  itemHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: spacing.md,
  },
  itemBadge: {
    width: 28,
    height: 28,
    borderRadius: borderRadius.full,
    backgroundColor: `${colors.primary}20`,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: spacing.sm,
  },
  itemBadgeText: {
    ...typography.bodyMedium,
    color: colors.primary,
  },
  itemLabel: {
    ...typography.bodyMedium,
    color: colors.textSecondary,
    flex: 1,
  },
  removeBtn: {
    width: 36,
    height: 36,
    borderRadius: borderRadius.sm,
    backgroundColor: `${colors.error}15`,
    justifyContent: 'center',
    alignItems: 'center',
  },
  addItemBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: spacing.md,
    marginBottom: spacing.xxl,
    borderWidth: 1.5,
    borderColor: colors.primary,
    borderStyle: 'dashed',
    borderRadius: borderRadius.md,
    gap: spacing.sm,
  },
  addItemText: {
    ...typography.bodyMedium,
    color: colors.primary,
  },
  textAreaLabel: {
    ...typography.label,
    color: colors.textSecondary,
    marginBottom: spacing.xs,
  },
  textAreaContainer: {
    flexDirection: 'row',
    backgroundColor: colors.backgroundSecondary,
    borderWidth: 1.5,
    borderRadius: borderRadius.md,
    padding: spacing.md,
    minHeight: 120,
    alignItems: 'flex-start',
  },
  textAreaIcon: {
    marginRight: spacing.sm,
    marginTop: 2,
  },
  textAreaInput: {
    flex: 1,
    color: colors.textPrimary,
    ...typography.body,
    minHeight: 90,
    textAlignVertical: 'top',
  },
  errorRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: spacing.xs,
  },
  errorText: {
    ...typography.caption,
    color: colors.error,
    marginLeft: spacing.xs,
  },
  submitContainer: {
    marginTop: spacing.lg,
    paddingBottom: spacing.xl,
  },
});
