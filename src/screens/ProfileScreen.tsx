import React, {useState} from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Image,
  ImageSourcePropType,
} from 'react-native';
import SwitchToggle from 'react-native-switch-toggle';
import {images} from '../assets';
import {ScreenWrapper} from '../components';

interface InfoItem {
  id: string;
  icon: ImageSourcePropType;
  label: string;
  value: string;
}

interface SecuritySetting {
  id: string;
  icon: ImageSourcePropType;
  label: string;
  description: string;
  key: 'faceId' | 'fingerprint';
}

interface AppearanceSetting {
  id: string;
  icon: ImageSourcePropType;
  label: string;
}

const ProfileScreen: React.FC = () => {
  const [securitySettings, setSecuritySettings] = useState({
    faceId: false,
    fingerprint: false,
  });

  const contactInfo: InfoItem[] = [
    {
      id: '1',
      icon: images.email,
      label: 'Email',
      value: 'Sample@example.com',
    },
    {
      id: '2',
      icon: images.phone,
      label: 'Phone',
      value: '(988) 000- 8888',
    },
    {
      id: '3',
      icon: images.dob,
      label: 'DOB',
      value: 'Sample@example.com',
    },
  ];

  const securityItems: SecuritySetting[] = [
    {
      id: '1',
      icon: images.faceId,
      label: 'Face ID',
      description: 'Use Face ID to unlock the app',
      key: 'faceId',
    },
    {
      id: '2',
      icon: images.fingerprint,
      label: 'Fingerprint',
      description: 'Use Fingerprint to unlock the app',
      key: 'fingerprint',
    },
  ];

  const appearanceItems: AppearanceSetting[] = [
    {
      id: '1',
      icon: images.dob,
      label: 'Dark Mode',
    },
  ];

  const toggleSecurity = (key: 'faceId' | 'fingerprint') => {
    setSecuritySettings(prev => ({
      ...prev,
      [key]: !prev[key],
    }));
  };

  return (
    <ScreenWrapper
      title="Profile"
      leftIcon={<Image source={images.leftback} />}
      rightIcon={<Image source={images.back} />}
      onLeftPress={() => {}}
      onRightPress={() => {}}
      backgroundColor="#e0e8ff">
      <ScrollView
        style={styles.container}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}>
        <View style={styles.profileHeader}>
          <View style={styles.profileImageContainer}>
            <Image source={images.profile} style={styles.profileImage} />
          </View>
          <Text style={styles.profileName}>Sarah Joe</Text>
        </View>

        <View style={styles.infoSection}>
          {contactInfo.map(item => (
            <View key={item.id} style={styles.infoItem}>
              <View style={styles.iconContainer}>
                <Image source={item.icon} style={styles.iconImage} />
              </View>
              <View style={styles.infoContent}>
                <Text style={styles.infoLabel}>{item.label}</Text>
                <Text style={styles.infoValue}>{item.value}</Text>
              </View>
            </View>
          ))}
        </View>

        <View style={styles.sectionContainer}>
          <Text style={styles.sectionTitle}>Security</Text>
          {securityItems.map(item => (
            <View key={item.id} style={styles.settingItem}>
              <View style={styles.iconContainer}>
                <Image source={item.icon} style={styles.iconImage} />
              </View>
              <View style={styles.settingContent}>
                <Text style={styles.settingLabel}>{item.label}</Text>
                <Text style={styles.settingDescription}>
                  {item.description}
                </Text>
              </View>
              <SwitchToggle
                switchOn={securitySettings[item.key]}
                onPress={() => toggleSecurity(item.key)}
                circleColorOff="#FFFFFF"
                circleColorOn="#FFFFFF"
                backgroundColorOn="#34C759"
                backgroundColorOff="#E5E5EA"
                containerStyle={{width: 50, height: 28, borderRadius: 25}}
                circleStyle={{width: 24, height: 24, borderRadius: 12}}
              />
            </View>
          ))}
        </View>

        <View style={styles.sectionContainer}>
          <Text style={styles.sectionTitle}>Appearance</Text>
          {appearanceItems.map(item => (
            <View key={item.id} style={styles.settingItem}>
              <View style={styles.iconContainer}>
                <Image source={item.icon} style={styles.iconImage} />
                </View>
              <View style={styles.settingContent}>
                <Text style={styles.settingLabel}>{item.label}</Text>
              </View>
            </View>
          ))}
        </View>
      </ScrollView>
    </ScreenWrapper>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    // backgroundColor:"green",
    borderTopRightRadius:30,
    borderTopLeftRadius:30,
  },
  scrollContent: {
    paddingBottom: 24,
  },
  navIcon: {
    fontSize: 20,
    color: '#000000',
    fontWeight: '600',
  },
  profileHeader: {
    alignItems: 'center',
    paddingTop: 32,
    paddingBottom: 24,
  },
  profileImageContainer: {
    width: 140,
    height: 140,
    borderRadius: 70,
    borderWidth: 4,
    borderColor: '#3B82F6',
    padding: 4,
    marginBottom: 16,
  },
  profileImage: {
    width: '100%',
    height: '100%',
    borderRadius: 66,
  },
  profileName: {
    fontSize: 22,
    fontWeight: '600',
    color: '#000000',
  },
  infoSection: {
    paddingHorizontal: 20,
    marginBottom: 16,
  },
  infoItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
  },
  iconContainer: {
    width: 40,
    height: 40,
    borderRadius: 12,
    backgroundColor: '#E8F0FE',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  iconImage: {
    width: 24,
    height: 24,
    resizeMode: 'contain',
  },
  iconPlaceholder: {
    width: 24,
    height: 24,
    resizeMode: 'contain',
  },
  infoContent: {
    flex: 1,
  },
  infoLabel: {
    fontSize: 16,
    fontWeight: '400',
    color: '#000000',
    marginBottom: 2,
  },
  infoValue: {
    fontSize: 14,
    color: '#8E8E93',
  },
  sectionContainer: {
    paddingHorizontal: 20,
    marginTop: 16,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '500',
    color: '#000000',
    marginBottom: 12,
  },
  settingItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
  },
  settingContent: {
    flex: 1,
  },
  settingLabel: {
    fontSize: 16,
    fontWeight: '400',
    color: '#000000',
    marginBottom: 2,
  },
  settingDescription: {
    fontSize: 13,
    color: '#8E8E93',
  },
});

export default ProfileScreen;
