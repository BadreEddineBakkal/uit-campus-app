import React, { useEffect } from 'react';
import { View, Text, ActivityIndicator, Image } from 'react-native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';

type RootStackParamList = {
  Splash: undefined;
  Onboarding: undefined;
};

type SplashScreenProps = {
  navigation: NativeStackNavigationProp<RootStackParamList, 'Splash'>;
};

export default function SplashScreen({ navigation }: SplashScreenProps) {
  useEffect(() => {
    const timer = setTimeout(() => {
      navigation.replace('Onboarding');
    }, 3000);

    return () => clearTimeout(timer);
  }, [navigation]);

  return (
    <View className="flex-1 bg-indigo-600 justify-center items-center">
      {/* 
        Add your logo here. 
        If local: source={require('../../assets/logo_campus_kenitra.png')}
        If online (for testing): source={{ uri: 'https://via.placeholder.com/150' }}
      */}
      <Image 
        source={require('../../assets/logo_campus_kenitra.png')} 
        className="w-32 h-32 mb-6 rounded-full" 
        resizeMode="contain" 
      />
      
      <Text className="text-white text-3xl font-bold mb-2">UIT Campus</Text>
      <Text className="text-indigo-200 text-base mb-10">Smart Student Network</Text>
      
      <ActivityIndicator size="large" color="#ffffff" />
    </View>
  );
}