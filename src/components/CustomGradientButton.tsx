import React from 'react';
import {
  TouchableOpacity,
  Text,
  StyleSheet,
  ViewStyle,
  TextStyle,
  ActivityIndicator,
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';

interface CustomGradientButtonProps {
  title: string;
  onPress: () => void;
  disabled?: boolean;
  loading?: boolean;
  colors?: string[];
  direction?: 'horizontal' | 'vertical' | 'diagonal';
  start?: { x: number; y: number };
  end?: { x: number; y: number };
  size?: 'small' | 'medium' | 'large';
  containerStyle?: ViewStyle;
  textStyle?: TextStyle;
  loadingColor?: string;
  borderRadius?: number;
}

const CustomGradientButton: React.FC<CustomGradientButtonProps> = ({
  title,
  onPress,
  disabled = false,
  loading = false,
  colors = ['#3B82F6', '#1D4ED8'],
  direction = 'horizontal',
  start,
  end,
  size = 'medium',
  containerStyle,
  textStyle,
  loadingColor = '#FFFFFF',
  borderRadius = 8,
}) => {
  const getGradientProps = () => {
    const defaultStart = { x: 0, y: 0 };
    const defaultEnd = { x: 1, y: 0 };

    switch (direction) {
      case 'horizontal':
        return {
          start: start || defaultStart,
          end: end || defaultEnd,
        };
      case 'vertical':
        return {
          start: start || { x: 0, y: 0 },
          end: end || { x: 0, y: 1 },
        };
      case 'diagonal':
        return {
          start: start || { x: 0, y: 0 },
          end: end || { x: 1, y: 1 },
        };
      default:
        return {
          start: start || defaultStart,
          end: end || defaultEnd,
        };
    }
  };

  const getButtonStyle = () => {
    const baseStyle = [styles.button, styles[size]];
    return [...baseStyle, { borderRadius }];
  };

  const getTextStyle = () => {
    return [styles.text, styles[`${size}Text`]];
  };

  const gradientProps = getGradientProps();

  return (
    <TouchableOpacity
      style={[getButtonStyle(), containerStyle]}
      onPress={onPress}
      disabled={disabled || loading}
      activeOpacity={0.8}
    >
      <LinearGradient
        colors={disabled ? ['#E5E7EB', '#D1D5DB'] : colors}
        start={gradientProps.start}
        end={gradientProps.end}
        style={[styles.gradient, { borderRadius }]}
      >
        {loading ? (
          <ActivityIndicator color={loadingColor} size="small" />
        ) : (
          <Text style={[...getTextStyle(), textStyle]}>{title}</Text>
        )}
      </LinearGradient>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  button: {
    borderRadius: 8,
    overflow: 'hidden',
  },
  small: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    minHeight: 36,
  },
  medium: {
    paddingHorizontal: 24,
    paddingVertical: 12,
    minHeight: 48,
  },
  large: {
    paddingHorizontal: 32,
    paddingVertical: 16,
    minHeight: 56,
  },
  gradient: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    flexDirection: 'row',
  },
  text: {
    color: '#FFFFFF',
    fontWeight: '600',
    textAlign: 'center',
  },
  smallText: {
    fontSize: 14,
  },
  mediumText: {
    fontSize: 16,
  },
  largeText: {
    fontSize: 18,
  },
});

export default CustomGradientButton;
