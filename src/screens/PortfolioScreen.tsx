import React from 'react';
import {View, StyleSheet} from 'react-native';
import ScreenLayout from '../components/ScreenLayout';

const PortfolioScreen: React.FC = () => {
  return (
    <ScreenLayout backgroundColor="white">
      <View style={styles.container} />
    </ScreenLayout>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});

export default PortfolioScreen;

