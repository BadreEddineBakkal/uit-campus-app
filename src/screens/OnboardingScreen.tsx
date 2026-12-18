import React, { useState, useRef } from 'react';
import { View, Text, FlatList, TouchableOpacity, Dimensions, NativeSyntheticEvent, NativeScrollEvent, SafeAreaView } from 'react-native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';

const { width } = Dimensions.get('window');

const SLIDES = [
  {
    id: '1',
    title: 'مرحبا بيك فـ UIT Campus 🎓',
    description: 'الساحة الافتراضية الأولى ديال طلبة جامعة ابن طفيل. كلشي مجموع فبلاصتك.',
  },
  {
    id: '2',
    title: 'المراجعة والكرا ساهلين 📚',
    description: 'قلب على معامن تراجع الموديلات لي وحلتي فيهم، ولا لقى كولوكاطير بسهولة.',
  },
  {
    id: '3',
    title: 'حصري لطلبة القنيطرة 🔒',
    description: 'الكومينوتي نقية ومسدودة. تسجل دابا وبدا تواصل مع صحابك فالجامعة.',
  }
];

type RootStackParamList = {
  Splash: undefined;
  Onboarding: undefined;
};

type Props = {
  navigation: NativeStackNavigationProp<RootStackParamList, 'Onboarding'>;
};

export default function OnboardingScreen({ navigation }: Props) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const flatListRef = useRef<FlatList>(null);

  const handleScroll = (event: NativeSyntheticEvent<NativeScrollEvent>) => {
    const scrollPosition = event.nativeEvent.contentOffset.x;
    const index = Math.round(scrollPosition / width);
    setCurrentIndex(index);
  };

  return (
    <SafeAreaView className="flex-1 bg-white">
      {/* القسم الفوقاني: الوريقات لي كيدوزو */}
      <View className="flex-[3]">
        <FlatList
          ref={flatListRef}
          data={SLIDES}
          horizontal
          pagingEnabled
          showsHorizontalScrollIndicator={false}
          bounces={false}
          onScroll={handleScroll}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => (
            <View style={{ width }} className="justify-center items-center px-6">
              <View className="w-64 h-64 bg-indigo-100 rounded-full mb-8 justify-center items-center">
                 <Text className="text-6xl">✨</Text>
              </View>
              <Text className="text-3xl font-extrabold text-gray-900 text-center mb-4">
                {item.title}
              </Text>
              <Text className="text-base text-gray-500 text-center leading-relaxed">
                {item.description}
              </Text>
            </View>
          )}
        />
      </View>

      {/* القسم التحتاني: النقط والأزرار */}
      <View className="flex-[1] justify-between px-6 pb-10">
        <View className="flex-row justify-center space-x-2 mb-6">
          {SLIDES.map((_, index) => (
            <View
              key={index}
              className={`h-2.5 rounded-full ${
                currentIndex === index ? 'w-8 bg-indigo-600' : 'w-2.5 bg-gray-300'
              }`}
            />
          ))}
        </View>

        <View className="space-y-3 mt-4 flex-col gap-4">
          <TouchableOpacity 
            className="w-full bg-indigo-600 py-4 rounded-xl items-center shadow-sm"
          >
            <Text className="text-white text-lg font-bold">إنشاء حساب جديد</Text>
          </TouchableOpacity>

          <TouchableOpacity 
            className="w-full bg-indigo-50 py-4 rounded-xl items-center border border-indigo-100"
          >
            <Text className="text-indigo-700 text-lg font-bold">تسجيل الدخول</Text>
          </TouchableOpacity>
        </View>
      </View>
    </SafeAreaView>
  );
}