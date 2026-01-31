
import React, { useState } from 'react';
import { View, StyleSheet, SafeAreaView, Dimensions } from 'react-native';
import { ScreenName } from './types';
import WelcomeScreen from './screens/WelcomeScreen';
import OnboardingScreen from './screens/OnboardingScreen';
import LoginScreen from './screens/LoginScreen';
import OtpScreen from './screens/OtpScreen';
import BrowseScreen from './screens/BrowseScreen';
import CreateOfferingScreen from './screens/CreateOfferingScreen';
import OfferingDetailsScreen from './screens/OfferingDetailsScreen';
import NotificationScreen from './screens/NotificationScreen';
import ProfileSettingsScreen from './screens/ProfileSettingsScreen';
import MessagesScreen from './screens/MessagesScreen';
import ChatScreen from './screens/ChatScreen';
import TripHistoryScreen from './screens/TripHistoryScreen';

const { width } = Dimensions.get('window');

const App: React.FC = () => {
  const [currentScreen, setCurrentScreen] = useState<ScreenName>('WELCOME');
  const [history, setHistory] = useState<ScreenName[]>([]);

  const navigateTo = (screen: ScreenName) => {
    setHistory(prev => [...prev, currentScreen]);
    setCurrentScreen(screen);
  };

  const goBack = () => {
    if (history.length > 0) {
      const lastScreen = history[history.length - 1];
      setHistory(prev => prev.slice(0, -1));
      setCurrentScreen(lastScreen);
    }
  };

  const renderScreen = () => {
    switch (currentScreen) {
      case 'WELCOME': 
        return <WelcomeScreen onGetStarted={() => navigateTo('ONBOARDING')} onLogin={() => navigateTo('LOGIN')} />;
      case 'ONBOARDING': 
        return <OnboardingScreen onSkip={() => navigateTo('BROWSE')} onComplete={() => navigateTo('BROWSE')} />;
      case 'LOGIN': 
        return <LoginScreen onBack={goBack} onSendCode={() => navigateTo('OTP')} />;
      case 'OTP': 
        return <OtpScreen onBack={goBack} onVerify={() => navigateTo('BROWSE')} />;
      case 'BROWSE': 
        return <BrowseScreen onOfferingSelect={() => navigateTo('OFFERING_DETAILS')} onCreateClick={() => navigateTo('CREATE_OFFERING')} onProfileClick={() => navigateTo('PROFILE_SETTINGS')} onNotifyClick={() => navigateTo('NOTIFICATIONS')} onChatClick={() => navigateTo('MESSAGES')} />;
      case 'OFFERING_DETAILS': 
        return <OfferingDetailsScreen onBack={goBack} />;
      case 'CREATE_OFFERING': 
        return <CreateOfferingScreen onBack={goBack} onFinish={() => navigateTo('BROWSE')} />;
      case 'NOTIFICATIONS': 
        return <NotificationScreen onBack={goBack} />;
      case 'MESSAGES': 
        return <MessagesScreen onBack={goBack} onChatSelect={() => navigateTo('CHAT')} />;
      case 'CHAT': 
        return <ChatScreen onBack={goBack} />;
      case 'PROFILE_SETTINGS': 
        return <ProfileSettingsScreen onBack={goBack} onLogout={() => navigateTo('WELCOME')} onTripHistoryClick={() => navigateTo('TRIP_HISTORY')} />;
      case 'TRIP_HISTORY':
        return <TripHistoryScreen onBack={goBack} />;
      default: 
        return <WelcomeScreen onGetStarted={() => navigateTo('ONBOARDING')} onLogin={() => navigateTo('LOGIN')} />;
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.screenWrapper}>
        {renderScreen()}
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#101622',
    alignItems: 'center',
    justifyContent: 'center',
  },
  screenWrapper: {
    width: Math.min(width, 450),
    height: '100%',
    backgroundColor: '#101622',
    overflow: 'hidden',
    position: 'relative',
  }
});

export default App;