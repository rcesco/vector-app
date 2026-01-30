import React from 'react';
import {
  TouchableOpacity,
  Text,
  StyleSheet,
  ActivityIndicator,
  ViewStyle,
  TextStyle,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { colors, gradients, typography, borderRadius, spacing } from '../theme';

type ButtonVariant = 'primary' | 'secondary' | 'outline' | 'ghost' | 'danger';
type ButtonSize = 'small' | 'medium' | 'large';

interface ButtonProps {
  title: string;
  onPress: () => void;
  variant?: ButtonVariant;
  size?: ButtonSize;
  icon?: keyof typeof Ionicons.glyphMap;
  iconPosition?: 'left' | 'right';
  loading?: boolean;
  disabled?: boolean;
  fullWidth?: boolean;
  style?: ViewStyle;
}

export const Button: React.FC<ButtonProps> = ({
  title,
  onPress,
  variant = 'primary',
  size = 'medium',
  icon,
  iconPosition = 'left',
  loading = false,
  disabled = false,
  fullWidth = false,
  style,
}) => {
  const sizeStyles = getSizeStyles(size);
  const isGradient = variant === 'primary' || variant === 'danger';
  const gradientColors = variant === 'danger'
    ? [colors.error, '#CC0000'] as const
    : gradients.button;

  const content = (
    <>
      {loading ? (
        <ActivityIndicator color={colors.textPrimary} size="small" />
      ) : (
        <>
          {icon && iconPosition === 'left' && (
            <Ionicons
              name={icon}
              size={sizeStyles.iconSize}
              color={getTextColor(variant)}
              style={{ marginRight: spacing.sm }}
            />
          )}
          <Text style={[styles.text, sizeStyles.text, { color: getTextColor(variant) }]}>
            {title}
          </Text>
          {icon && iconPosition === 'right' && (
            <Ionicons
              name={icon}
              size={sizeStyles.iconSize}
              color={getTextColor(variant)}
              style={{ marginLeft: spacing.sm }}
            />
          )}
        </>
      )}
    </>
  );

  if (isGradient) {
    return (
      <TouchableOpacity
        onPress={onPress}
        disabled={disabled || loading}
        activeOpacity={0.85}
        style={[fullWidth && styles.fullWidth, style]}
      >
        <LinearGradient
          colors={gradientColors}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 0 }}
          style={[
            styles.base,
            sizeStyles.container,
            fullWidth && styles.fullWidth,
            disabled && styles.disabled,
          ]}
        >
          {content}
        </LinearGradient>
      </TouchableOpacity>
    );
  }

  return (
    <TouchableOpacity
      onPress={onPress}
      disabled={disabled || loading}
      activeOpacity={0.85}
      style={[
        styles.base,
        sizeStyles.container,
        getVariantStyle(variant),
        fullWidth && styles.fullWidth,
        disabled && styles.disabled,
        style,
      ]}
    >
      {content}
    </TouchableOpacity>
  );
};

function getTextColor(variant: ButtonVariant): string {
  switch (variant) {
    case 'outline':
      return colors.primary;
    case 'ghost':
      return colors.textSecondary;
    case 'danger':
      return colors.textPrimary;
    default:
      return colors.textPrimary;
  }
}

function getVariantStyle(variant: ButtonVariant): ViewStyle {
  switch (variant) {
    case 'secondary':
      return { backgroundColor: colors.backgroundTertiary };
    case 'outline':
      return { backgroundColor: 'transparent', borderWidth: 1.5, borderColor: colors.primary };
    case 'ghost':
      return { backgroundColor: 'transparent' };
    default:
      return {};
  }
}

function getSizeStyles(size: ButtonSize) {
  switch (size) {
    case 'small':
      return {
        container: { paddingVertical: 8, paddingHorizontal: 16 } as ViewStyle,
        text: typography.buttonSmall as TextStyle,
        iconSize: 16,
      };
    case 'large':
      return {
        container: { paddingVertical: 16, paddingHorizontal: 28 } as ViewStyle,
        text: typography.button as TextStyle,
        iconSize: 22,
      };
    default:
      return {
        container: { paddingVertical: 12, paddingHorizontal: 22 } as ViewStyle,
        text: typography.button as TextStyle,
        iconSize: 20,
      };
  }
}

const styles = StyleSheet.create({
  base: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: borderRadius.md,
  },
  text: {
    color: colors.textPrimary,
  },
  fullWidth: {
    width: '100%',
  },
  disabled: {
    opacity: 0.5,
  },
});
