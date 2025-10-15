import React from 'react';
import {View, Text, TouchableOpacity, StyleSheet, ViewStyle, StatusBar, StatusBarStyle} from 'react-native';
import {useSafeAreaInsets} from 'react-native-safe-area-context';

interface ScreenWrapperProps {
  children: React.ReactNode;
  title: string;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
  onLeftPress?: () => void;
  onRightPress?: () => void;
  backgroundColor?: string;
  headerBackgroundColor?: string;
  includeTopInset?: boolean;
  includeBottomInset?: boolean;
  contentStyle?: ViewStyle;
  statusBarStyle?: StatusBarStyle;
  statusBarBackgroundColor?: string;
}

const ScreenWrapper: React.FC<ScreenWrapperProps> = ({
  children,
  title,
  leftIcon,
  rightIcon,
  onLeftPress,
  onRightPress,
  backgroundColor = '#F5F5F7',
  includeTopInset = true,
  includeBottomInset = false,
  contentStyle,
  statusBarStyle = 'dark-content',
  statusBarBackgroundColor,
}) => {
  const insets = useSafeAreaInsets();

  return (
    <View
      style={[
        styles.container,
        {
          backgroundColor,
          paddingTop: includeTopInset ? insets.top : 0,
          paddingBottom: includeBottomInset ? insets.bottom : 0,
        },
      ]}>
      <StatusBar
        barStyle={statusBarStyle}
        backgroundColor={statusBarBackgroundColor || backgroundColor}
      />
      <View style={[styles.header, {backgroundColor: backgroundColor}]}>
        <View style={styles.leftContainer}>
          {leftIcon && onLeftPress ? (
            <TouchableOpacity onPress={onLeftPress} style={styles.iconButton}>
              {leftIcon}
            </TouchableOpacity>
          ) : (
            <View style={styles.iconButton} />
          )}
        </View>

        <View style={[styles.titleContainer, {backgroundColor: backgroundColor}]}>
          <Text style={styles.title}>{title}</Text>
        </View>

        <View style={styles.rightContainer}>
          {rightIcon && onRightPress ? (
            <TouchableOpacity onPress={onRightPress} style={styles.iconButton}>
              {rightIcon}
            </TouchableOpacity>
          ) : (
            <View style={styles.iconButton} />
          )}
        </View>
      </View>

      <View style={[styles.content, contentStyle]}>{children}</View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    // backgroundColor:"blue",
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 12,
  },
  leftContainer: {
    width: 40,
  },
  rightContainer: {
    width: 40,
  },
  titleContainer: {
    flex: 1,
    paddingLeft:31
    // alignItems: 'center',
  },
  title: {
    fontSize: 18,
    fontWeight: '600',
    color: '#000000',
  },
  iconButton: {
    width: 40,
    height: 40,
    alignItems: 'center',
    justifyContent: 'center',
  },
  content: {
    flex: 1,
    backgroundColor:"white",
    borderTopLeftRadius:30,
    borderTopRightRadius:30,
  },
});

export default ScreenWrapper;

