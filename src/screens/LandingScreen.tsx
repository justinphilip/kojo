import React from 'react';
import {
  View,
  StyleSheet,
  TouchableOpacity,
  Text,
  ImageBackground,
  Image,
} from 'react-native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../navigation/types';
import ScreenLayout from '../components/ScreenLayout';
import { images } from '../assets';

type LandingScreenProps = {
  navigation: NativeStackNavigationProp<RootStackParamList, 'Landing'>;
};

const LandingScreen: React.FC<LandingScreenProps> = ({ navigation }) => {
  return (
    <ScreenLayout style={styles.container}>
      <Image source={images.landing} style={styles.image}>
      
       
      </Image>
      <View style={styles.content}>
        <Text style={styles.title}>Your Credit Score</Text>
        <Text style={styles.description}>
          We provide you with the tools to monitor, understand, and improve your
          credit score.
        </Text>
     
      </View>
      <TouchableOpacity 
          style={styles.button} onPress={() => navigation.navigate('login')}>
            <Image source={images.button}  />
          </TouchableOpacity>
    </ScreenLayout>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,

  },
  image: {

  },
  title: {
    fontSize: 36,
    color: 'black',
  },
  description: {
    fontSize: 16,
    color: 'black',
    width: '80%',
  },
  content: {
    // flex: 1,
    gap:10,
    paddingHorizontal:16
  
  },
  button: {
position:'absolute',
bottom:16,
right:10,

  },
});

export default LandingScreen;
