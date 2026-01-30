import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  StatusBar,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { colors, gradients, typography, spacing, borderRadius } from '../theme';
import type { RootStackParamList } from '../navigation/AppNavigator';

type HomeNavigationProp = NativeStackNavigationProp<RootStackParamList>;

export const HomeScreen: React.FC = () => {
  const navigation = useNavigation<HomeNavigationProp>();

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor={colors.backgroundSecondary} />

      {/* Header */}
      <View style={styles.header}>
        <View style={styles.headerLeft}>
          <LinearGradient
            colors={gradients.primary}
            style={styles.logoIcon}
          >
            <Text style={styles.logoLetter}>V</Text>
          </LinearGradient>
          <View>
            <Text style={styles.greeting}>Bem-vindo,</Text>
            <Text style={styles.userName}>Usuário</Text>
          </View>
        </View>
        <TouchableOpacity style={styles.notificationBtn}>
          <Ionicons name="notifications-outline" size={24} color={colors.textSecondary} />
        </TouchableOpacity>
      </View>

      <View style={styles.content}>
        <TouchableOpacity
          style={styles.menuCard}
          activeOpacity={0.8}
          onPress={() => navigation.navigate('EPIRequest')}
        >
          <View style={[styles.menuIconContainer, { backgroundColor: `${colors.info}20` }]}>
            <Ionicons name="shield-checkmark-outline" size={24} color={colors.info} />
          </View>
          <Text style={styles.menuTitle}>Solicitar EPI</Text>
          <View style={styles.menuArrow}>
            <Ionicons name="chevron-forward" size={16} color={colors.textTertiary} />
          </View>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.menuCard, { marginTop: spacing.md }]}
          activeOpacity={0.8}
          onPress={() => navigation.navigate('EPIList')}
        >
          <View style={[styles.menuIconContainer, { backgroundColor: `${colors.warning}20` }]}>
            <Ionicons name="list-outline" size={24} color={colors.warning} />
          </View>
          <Text style={styles.menuTitle}>Minhas Solicitações</Text>
          <View style={styles.menuArrow}>
            <Ionicons name="chevron-forward" size={16} color={colors.textTertiary} />
          </View>
        </TouchableOpacity>
      </View>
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
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: spacing.xl,
    paddingTop: 56,
    paddingBottom: spacing.lg,
    backgroundColor: colors.backgroundSecondary,
  },
  headerLeft: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  logoIcon: {
    width: 42,
    height: 42,
    borderRadius: borderRadius.md,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: spacing.md,
  },
  logoLetter: {
    ...typography.h3,
    color: colors.textPrimary,
  },
  greeting: {
    ...typography.bodySmall,
    color: colors.textSecondary,
  },
  userName: {
    ...typography.h4,
    color: colors.textPrimary,
  },
  notificationBtn: {
    width: 42,
    height: 42,
    borderRadius: borderRadius.md,
    backgroundColor: colors.surface,
    justifyContent: 'center',
    alignItems: 'center',
  },
  content: {
    flex: 1,
    padding: spacing.xl,
  },
  menuCard: {
    backgroundColor: colors.surface,
    borderRadius: borderRadius.lg,
    padding: spacing.lg,
    borderWidth: 1,
    borderColor: colors.border,
    flexDirection: 'row',
    alignItems: 'center',
  },
  menuIconContainer: {
    width: 44,
    height: 44,
    borderRadius: borderRadius.md,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: spacing.lg,
  },
  menuTitle: {
    ...typography.h4,
    color: colors.textPrimary,
    flex: 1,
  },
  menuArrow: {
    width: 28,
    height: 28,
    borderRadius: borderRadius.sm,
    backgroundColor: colors.backgroundTertiary,
    justifyContent: 'center',
    alignItems: 'center',
  },
});
