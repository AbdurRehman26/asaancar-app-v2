
import React from 'react';
import { View, Text, Image, TouchableOpacity, StyleSheet, TextInput, KeyboardAvoidingView, Platform } from 'react-native';

interface LoginScreenProps {
  onBack: () => void;
  onSendCode: () => void;
}

const LoginScreen: React.FC<LoginScreenProps> = ({ onBack, onSendCode }) => {
  return (
    <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : 'height'} style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={onBack} style={styles.backBtn}>
          <Text style={styles.iconBack}>arrow_back_ios_new</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.content}>
        <View style={styles.imageCard}>
          <Image 
            source={{ uri: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCq9vjcIzoUwS9yWM_DVyZdFscKyQU16zXk4JKVj8Y41Z-A8Qo9VaDBbulT5bT3vfoLrEDJ1uk7hTFQt0o09q7YIhb3P6Iz0sMx0S1n2kYFjiRQMYu1l0oxnIZLEvHRB2Vaw93VTTCn7b1Ar_CshHUlR679jwLM1lYJy65azzyFTHoKHurfInFNIleLnn8LrFnrFs_Pg4FsbbWlqXx4p_Hn3CpDd1IfYl7ia8dvHWa8b8AkhEaixOxkR5TwroewNwPSehAAAGySN96I' }} 
            style={styles.image} 
          />
          <View style={styles.logoOverlay}>
            <View style={styles.logoIcon}>
              <Text style={styles.iconTaxi}>local_taxi</Text>
            </View>
          </View>
        </View>

        <Text style={styles.headline}>Let's get you moving.</Text>
        <Text style={styles.subheadline}>Enter your phone number to sign in or create an account with AsaanCar.</Text>

        <View style={styles.inputSection}>
          <Text style={styles.label}>Mobile Number</Text>
          <View style={styles.phoneRow}>
            <View style={styles.countryCode}>
              <Image source={{ uri: 'https://flagcdn.com/pk.svg' }} style={styles.flag} />
              <Text style={styles.codeText}>+92</Text>
            </View>
            <TextInput 
              placeholder="300 1234567" 
              placeholderTextColor="#64748b" 
              keyboardType="phone-pad"
              style={styles.input}
            />
          </View>
          <Text style={styles.disclaimer}>By continuing, you may receive an SMS for verification. Message and data rates may apply.</Text>
        </View>
      </View>

      <View style={styles.footer}>
        <TouchableOpacity style={styles.primaryBtn} onPress={onSendCode}>
          <Text style={styles.btnText}>Send Code</Text>
          <Text style={styles.iconNext}>arrow_forward</Text>
        </TouchableOpacity>
        <Text style={styles.termsText}>
          Read our <Text style={styles.link}>Terms of Service</Text> & <Text style={styles.link}>Privacy Policy</Text>
        </Text>
      </View>
    </KeyboardAvoidingView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#101622' },
  header: { paddingTop: 40, paddingHorizontal: 16 },
  backBtn: { width: 44, height: 44, borderRadius: 22, alignItems: 'center', justifyContent: 'center' },
  iconBack: { fontFamily: 'Material Symbols Outlined', fontSize: 24, color: 'white' },
  content: { flex: 1, paddingHorizontal: 24, alignItems: 'center', paddingTop: 20 },
  imageCard: { width: 280, height: 210, borderRadius: 24, backgroundColor: '#1c2333', overflow: 'hidden', marginBottom: 32 },
  image: { width: '100%', height: '100%' },
  logoOverlay: { ...StyleSheet.absoluteFillObject, backgroundColor: 'rgba(16, 22, 34, 0.4)', justifyContent: 'flex-end', alignItems: 'center', paddingBottom: 16 },
  logoIcon: { width: 48, height: 48, borderRadius: 24, backgroundColor: '#7e246c', alignItems: 'center', justifyContent: 'center' },
  iconTaxi: { fontFamily: 'Material Symbols Outlined', fontSize: 24, color: 'white' },
  headline: { color: 'white', fontSize: 28, fontWeight: '800', textAlign: 'center', marginBottom: 12 },
  subheadline: { color: '#94a3b8', fontSize: 14, textAlign: 'center', lineHeight: 22, paddingHorizontal: 20 },
  inputSection: { width: '100%', marginTop: 40 },
  label: { color: 'white', fontSize: 14, fontWeight: '600', marginBottom: 8, marginLeft: 4 },
  phoneRow: { flexDirection: 'row', gap: 12 },
  countryCode: { width: 90, height: 56, backgroundColor: '#1c2333', borderRadius: 16, borderWidth: 1, borderColor: '#2d3748', flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 8 },
  flag: { width: 20, height: 14 },
  codeText: { color: 'white', fontSize: 16, fontWeight: '700' },
  input: { flex: 1, height: 56, backgroundColor: '#1c2333', borderRadius: 16, borderWidth: 1, borderColor: '#2d3748', color: 'white', fontSize: 18, fontWeight: '600', paddingHorizontal: 16 },
  disclaimer: { color: '#64748b', fontSize: 11, textAlign: 'center', marginTop: 16, lineHeight: 18 },
  footer: { padding: 24, paddingBottom: 40 },
  primaryBtn: { height: 56, backgroundColor: '#7e246c', borderRadius: 16, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 10, shadowColor: '#7e246c', shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.3, shadowRadius: 8, elevation: 6 },
  btnText: { color: 'white', fontSize: 18, fontWeight: '700' },
  iconNext: { fontFamily: 'Material Symbols Outlined', fontSize: 22, color: 'white' },
  termsText: { color: '#64748b', fontSize: 12, textAlign: 'center', marginTop: 20 },
  link: { color: '#7e246c', fontWeight: '700', textDecorationLine: 'underline' }
});

export default LoginScreen;
