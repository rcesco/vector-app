import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  StatusBar,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors, typography, spacing, borderRadius } from '../theme';
import { mockEPIRequests } from '../data/mockEPIRequests';
import { EPIRequestItem } from '../types/epiRequest';

interface EPIListScreenProps {
  onGoBack: () => void;
  onOpenSignature: (requestId: string) => void;
}

const formatDate = (dateString: string): string => {
  const date = new Date(dateString);
  return date.toLocaleDateString('pt-BR', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
  });
};

export const EPIListScreen: React.FC<EPIListScreenProps> = ({
  onGoBack,
  onOpenSignature,
}) => {
  const pendingRequests = mockEPIRequests.filter(r => r.status === 'pendente');
  const approvedRequests = mockEPIRequests.filter(r => r.status === 'aprovada');

  const renderRequestCard = (item: EPIRequestItem) => {
    const isApproved = item.status === 'aprovada';

    return (
      <TouchableOpacity
        key={item.id}
        style={styles.requestCard}
        activeOpacity={isApproved ? 0.8 : 1}
        onPress={() => isApproved && onOpenSignature(item.id)}
        disabled={!isApproved}
      >
        <View style={styles.requestRow}>
          <View style={styles.requestInfo}>
            <Text style={styles.requestName}>{item.epiName}</Text>
            <Text style={styles.requestMeta}>
              Qtd: {item.quantity} | {formatDate(item.requestDate)}
            </Text>
          </View>
          <View
            style={[
              styles.statusBadge,
              isApproved ? styles.badgeApproved : styles.badgePending,
            ]}
          >
            <Text
              style={[
                styles.statusText,
                isApproved ? styles.textApproved : styles.textPending,
              ]}
            >
              {isApproved ? 'Aprovada' : 'Pendente'}
            </Text>
          </View>
        </View>
        {isApproved && (
          <View style={styles.signatureHint}>
            <Ionicons name="create-outline" size={14} color={colors.primary} />
            <Text style={styles.signatureHintText}>Toque para assinar e confirmar</Text>
          </View>
        )}
      </TouchableOpacity>
    );
  };

  const renderSection = (title: string, items: EPIRequestItem[], emptyMessage: string) => (
    <View style={styles.section}>
      <Text style={styles.sectionTitle}>{title}</Text>
      {items.length > 0 ? (
        items.map(renderRequestCard)
      ) : (
        <View style={styles.emptyContainer}>
          <Ionicons name="document-outline" size={32} color={colors.textTertiary} />
          <Text style={styles.emptyText}>{emptyMessage}</Text>
        </View>
      )}
    </View>
  );

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor={colors.backgroundSecondary} />

      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity style={styles.backBtn} onPress={onGoBack}>
          <Ionicons name="arrow-back" size={22} color={colors.textPrimary} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Minhas Solicitações</Text>
        <View style={styles.headerRight} />
      </View>

      <ScrollView
        style={styles.content}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {renderSection('Pendentes', pendingRequests, 'Nenhuma solicitação pendente')}
        {renderSection('Aprovadas', approvedRequests, 'Nenhuma solicitação aprovada')}
      </ScrollView>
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
  section: {
    marginBottom: spacing.xxl,
  },
  sectionTitle: {
    ...typography.h3,
    color: colors.textPrimary,
    marginBottom: spacing.lg,
  },
  requestCard: {
    backgroundColor: colors.surface,
    borderRadius: borderRadius.lg,
    padding: spacing.lg,
    borderWidth: 1,
    borderColor: colors.border,
    marginBottom: spacing.md,
  },
  requestRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  requestInfo: {
    flex: 1,
    marginRight: spacing.md,
  },
  requestName: {
    ...typography.h4,
    color: colors.textPrimary,
    marginBottom: spacing.xs,
  },
  requestMeta: {
    ...typography.bodySmall,
    color: colors.textSecondary,
  },
  statusBadge: {
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.xs,
    borderRadius: borderRadius.full,
  },
  badgePending: {
    backgroundColor: `${colors.warning}20`,
  },
  badgeApproved: {
    backgroundColor: `${colors.success}20`,
  },
  statusText: {
    ...typography.caption,
    fontWeight: '600',
  },
  textPending: {
    color: colors.warning,
  },
  textApproved: {
    color: colors.success,
  },
  signatureHint: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: spacing.md,
    paddingTop: spacing.md,
    borderTopWidth: 1,
    borderTopColor: colors.border,
    gap: spacing.xs,
  },
  signatureHintText: {
    ...typography.caption,
    color: colors.primary,
  },
  emptyContainer: {
    backgroundColor: colors.surface,
    borderRadius: borderRadius.lg,
    padding: spacing.xxl,
    borderWidth: 1,
    borderColor: colors.border,
    alignItems: 'center',
    justifyContent: 'center',
  },
  emptyText: {
    ...typography.bodySmall,
    color: colors.textTertiary,
    marginTop: spacing.sm,
  },
});
