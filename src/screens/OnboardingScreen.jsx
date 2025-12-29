import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Image,
  ScrollView,
  TouchableOpacity,
  Dimensions,
  SafeAreaView,
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';

const { width } = Dimensions.get('window');

const OnboardingScreen = ({ navigation }) => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const onboardingData = [
    {
      id: 1,
      title: 'Schedule Doctor Appointments',
      description:
        'Book appointments with your preferred doctors hassle-free. Choose from a list of experienced healthcare professionals.',
      image: require('../../assets/images/Appointment.png'),
    },
    {
      id: 2,
      title: 'Medication Reminders',
      description:
        'Never miss a dose with smart medication reminders. Manage your prescriptions and stay on top of your health routine.',
      image: require('../../assets/images/medication-reminders.png'),
    },
    {
      id: 3,
      title: 'Secure Health Consultations',
      description:
        'Connect with healthcare professionals through secure consultations. Get expert advice from licensed doctors anytime, anywhere.',
      image: require('../../assets/images/Health.png'),
    },
  ];

  const handleScroll = (event) => {
    const scrollX = event.nativeEvent.contentOffset.x;
    const index = Math.round(scrollX / width);
    setCurrentIndex(index);
  };

  const handleSkip = () => {
    navigation.replace('Login');
  };

  const handleNext = () => {
    if (currentIndex < onboardingData.length - 1) {
      // Scroll to next
      setCurrentIndex(currentIndex + 1);
    } else {
      navigation.replace('Login');
    }
  };

  return (
    <LinearGradient
      colors={['#F8FBFF', '#FFFFFF']}
      start={{ x: 0, y: 0 }}
      end={{ x: 0, y: 1 }}
      style={styles.container}
    >
      <SafeAreaView style={styles.safeArea}>
        {/* Skip Button */}
        <TouchableOpacity
          style={styles.skipButton}
          onPress={handleSkip}
          activeOpacity={0.7}
        >
          <Text style={styles.skipText}>Skip</Text>
        </TouchableOpacity>

        {/* Curved Decoration Top */}
        <View style={styles.curveTop} />

        {/* ScrollView for Carousel */}
        <ScrollView
          horizontal
          pagingEnabled
          scrollEventThrottle={16}
          onScroll={handleScroll}
          showsHorizontalScrollIndicator={false}
          scrollEnabled={false}
          style={styles.scrollView}
        >
          {onboardingData.map((item) => (
            <View key={item.id} style={styles.slide}>
              {/* Illustration */}
              <View style={styles.illustrationContainer}>
                <Image
                  source={item.image}
                  style={styles.illustration}
                  resizeMode="contain"
                />
              </View>

              {/* Title */}
              <Text style={styles.title}>{item.title}</Text>

              {/* Description */}
              <Text style={styles.description}>{item.description}</Text>
            </View>
          ))}
        </ScrollView>

        {/* Pagination Dots */}
        <View style={styles.paginationContainer}>
          {onboardingData.map((_, index) => (
            <View
              key={index}
              style={[
                styles.dot,
                {
                  backgroundColor:
                    index === currentIndex ? '#001F7F' : '#D0D0D0',
                  width: index === currentIndex ? 30 : 12,
                },
              ]}
            />
          ))}
        </View>

        {/* Curved Decoration Bottom */}
        <View style={styles.curveBottom} />

        {/* Next Button */}
        <TouchableOpacity
          style={styles.nextButton}
          onPress={handleNext}
          activeOpacity={0.7}
        >
          <Text style={styles.nextButtonText}>→</Text>
        </TouchableOpacity>
      </SafeAreaView>
    </LinearGradient>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  safeArea: {
    flex: 1,
  },
  skipButton: {
    position: 'absolute',
    top: 20,
    right: 20,
    zIndex: 10,
  },
  skipText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#0052CC',
  },
  curveTop: {
    position: 'absolute',
    top: 0,
    left: 0,
    width: 250,
    height: 250,
    borderBottomRightRadius: 250,
    backgroundColor: '#E0F7F7',
    opacity: 0.6,
  },
  curveBottom: {
    position: 'absolute',
    bottom: 0,
    right: 0,
    width: 300,
    height: 300,
    borderTopLeftRadius: 300,
    backgroundColor: '#E0F7F7',
    opacity: 0.5,
  },
  scrollView: {
    flex: 1,
    marginTop: 40,
  },
  slide: {
    width: width,
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 30,
  },
  illustrationContainer: {
    width: width - 60,
    height: 280,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 40,
  },
  illustration: {
    width: '100%',
    height: '100%',
  },
  title: {
    fontSize: 28,
    fontWeight: '700',
    color: '#001F7F',
    textAlign: 'center',
    marginBottom: 15,
  },
  description: {
    fontSize: 15,
    fontWeight: '400',
    color: '#666666',
    textAlign: 'center',
    lineHeight: 22,
    marginBottom: 40,
  },
  paginationContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 30,
    gap: 8,
  },
  dot: {
    height: 6,
    borderRadius: 3,
    transitionDuration: '300ms',
  },
  nextButton: {
    position: 'absolute',
    bottom: 40,
    right: 30,
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: '#FFFFFF',
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 8,
    elevation: 5,
  },
  nextButtonText: {
    fontSize: 28,
    color: '#0052CC',
    fontWeight: '600',
  },
});

export default OnboardingScreen;
