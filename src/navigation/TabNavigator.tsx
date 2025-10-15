import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { MainTabParamList } from './types';

import HomeScreen from '../screens/HomeScreen';
import MessagesScreen from '../screens/MessagesScreen';
import MoneyScreen from '../screens/MoneyScreen';
import PortfolioScreen from '../screens/PortfolioScreen';
import ProfileScreen from '../screens/ProfileScreen';
import { HomeTabIcon } from '../components';
import { images } from '../assets';
import { Image, Text } from 'react-native';

const Tab = createBottomTabNavigator<MainTabParamList>();

const TabNavigator: React.FC = () => {
  return (
    <Tab.Navigator
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: '#007AFF',
        tabBarInactiveTintColor: '#8E8E93',
        tabBarStyle: {
          paddingBottom: 10,
          paddingTop: 10,
          height: 70,
        },
        tabBarLabelStyle: {
          fontSize: 12,
          fontWeight: '600',
        },
      }}
    >
      <Tab.Screen
        name="Home"
        component={HomeScreen}
        options={{
          tabBarLabel: ({ focused, color }) =>
            focused ? (
              <Text style={{ fontSize: 12, fontWeight: '600', color }}>
                Home
              </Text>
            ) : null,
          tabBarIcon: ({ focused }) => (
            <HomeTabIcon
              focused={focused}
              size={24}
              focusedImage={images.home}
              unfocusedImage={images.homeLine}
            />
          ),
        }}
      />
      <Tab.Screen
        name="Messages"
        component={MessagesScreen}
        options={{
          tabBarLabel: ({ focused, color }) =>
            focused ? (
              <Text style={{ fontSize: 12, fontWeight: '600', color }}>
                Messages
              </Text>
            ) : null,
          tabBarIcon: ({ focused }) => (
            <HomeTabIcon
              focused={focused}
              size={24}
              focusedImage={images.chat}
              unfocusedImage={images.chat}
            />
          ),
        }}
      />
      <Tab.Screen
        name="Money"
        component={MoneyScreen}
        options={{
          tabBarLabel: ({ focused, color }) =>
            focused ? (
              <Text style={{ fontSize: 12, fontWeight: '600', color }}>
                Money
              </Text>
            ) : null,
          tabBarIcon: ({ focused }) => (
            <HomeTabIcon
              focused={focused}
              size={24}
              focusedImage={images.money}
              unfocusedImage={images.money}
            />
          ),
        }}
      />
      <Tab.Screen
        name="Portfolio"
        component={PortfolioScreen}
        options={{
          tabBarLabel: ({ focused, color }) =>
            focused ? (
              <Text style={{ fontSize: 12, fontWeight: '600', color }}>
                Portfolio
              </Text>
            ) : null,
          tabBarIcon: ({ focused }) => (
            <HomeTabIcon
              focused={focused}
              size={24}
              focusedImage={images.graph}
              unfocusedImage={images.graph}
            />
          ),
        }}
      />
      <Tab.Screen
        name="Profile"
        component={ProfileScreen}
        options={{
          tabBarLabel: '',
          tabBarIcon: ({ focused }) => (
            <Image 
             
              source={images.profileSmall} 
            />
          ),
        }}
      />
    </Tab.Navigator>
  );
};

export default TabNavigator;
