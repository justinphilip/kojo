import React, { useState } from 'react';
import {
  View,
  StyleSheet,
  Text,
  Image,
  ScrollView,
  TextInput,
} from 'react-native';
import SwitchToggle from 'react-native-switch-toggle';
import ScreenLayout from '../components/ScreenLayout';
import { images } from '../assets';
import CustomTextInput from '../components/CustomTextInput';
import { CustomButton } from '../components';
import { useNavigation } from '@react-navigation/native';

const LandingScreen: React.FC = () => {
  const navigation = useNavigation();
  const [keepMeLoggedIn, setKeepMeLoggedIn] = useState(false);
  return (
    <ScreenLayout
      backgroundColor="white"
    >
      <ScrollView 
      
      contentContainerStyle={styles.contentContainer}
      style={styles.container}>
        <Image source={images.logo} style={styles.logo} />
        <View style={styles.inputContainer}>
          <View style={styles.phoneInputWrapper}>
            <Text style={styles.inputTitle}>Phone Number</Text>
            <View style={styles.phoneRow}>
              <View style={styles.countryContainer}>
                <Image source={images.usa} />
                <Image source={images.arrow} />
              </View>
              <TextInput
                style={styles.phoneInput}
                placeholder="Enter Your Phone Number"
                placeholderTextColor="rgba(110, 110, 110, 0.45)"
                keyboardType="phone-pad"
              />
            </View>
          </View>

          <CustomTextInput
            title="First Name"
            inputStyle={styles.input}
            placeholder="Enter First Name"
          />
          <CustomTextInput
            title="Last Name"
            inputStyle={styles.input}
            placeholder="Enter Last Name"
          />
          <CustomTextInput
            title="Email Address"
            inputStyle={styles.input}
            placeholder="Enter Your Email"
          />
          <View style={styles.biometricContainer}>
            <Image source={images.biometric} />
            <Text>Use Biometric Login</Text>
          </View>
        </View>
        <CustomButton
          variant="primary"
          containerStyle={styles.buttonContainer}
          title="Log in"
          onPress={() => navigation.navigate('MainTabs' as never)}
        />

        <View style={styles.keepLoggedInContainer}>
          <Text style={styles.text}>Keep me logged in</Text>
          <SwitchToggle
            switchOn={keepMeLoggedIn}
            onPress={() => setKeepMeLoggedIn(!keepMeLoggedIn)}
            circleColorOff="#FFFFFF"
            circleColorOn="#FFFFFF"
            backgroundColorOn="#34C759"
            backgroundColorOff="#E5E5EA"
            containerStyle={{ width: 50, height: 28, borderRadius: 25 }}
            circleStyle={{ width: 24, height: 24, borderRadius: 12 }}
          />
        </View>

        <Text style={styles.accountText}>
          Don’t have an account?
          <Text style={[styles.signupText, { color: '#3B82F6' }]}>
            {' '}
            Sign Up
          </Text>
        </Text>
      </ScrollView>
    </ScreenLayout>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  logo: {
    alignSelf: 'center',
    marginTop: 85,
  },
  inputContainer: {
    gap: 10,
    paddingHorizontal: 16,
    marginTop: 32,
  },
  input: {
    borderColor: 'rgba(232, 236, 244, 1)',
  },
  buttonContainer: {
    marginTop: 32,
    marginHorizontal: 16,
  },
  keepLoggedInContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: 16,
    paddingHorizontal: 16,
  },
  text: {
    fontSize: 16,
    fontWeight: '400',
    color: 'rgba(110, 110, 110, 1)',
  },
  accountText: {
    fontSize: 13,
    fontWeight: '400',
    marginTop: 16,
    textAlign: 'center',
    color: 'rgba(110, 110, 110, 1)',
  },
  signupText: {
    fontSize: 16,
    fontWeight: '500',
  },
  phoneInputWrapper: {
    marginVertical: 8,
  },
  inputTitle: {
    fontSize: 16,
    fontWeight: '400',
    color: '#374151',
    marginBottom: 8,
  },
  phoneRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  phoneInput: {
    flex: 1,
    borderWidth: 1,
    borderColor: 'rgba(232, 236, 244, 1)',
    borderRadius: 16,
    paddingHorizontal: 16,
    paddingVertical: 12,
    fontSize: 16,
    backgroundColor: '#FFFFFF',
    color: '#111827',
  },
  inputWrapper: {
    // flexDirection: 'row',
    // borderColor: 'rgba(232, 236, 244, 1)',
    // borderWidth: 1,
    // gap: 10,
  },
  biometricContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
  },
  countryContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    borderWidth: 1,
    borderColor: 'rgba(232, 236, 244, 1)',
    padding: 10,
    borderRadius: 16,
  },
  contentContainer: {
    flexGrow: 1,
    paddingBottom: 40,
  },
});

export default LandingScreen;
