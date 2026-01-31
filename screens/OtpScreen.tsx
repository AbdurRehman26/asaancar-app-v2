
import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Dimensions } from 'react-native';

const { width } = Dimensions.get('window');

interface OtpScreenProps {
  onBack: () => void;
  onVerify: () => void;
}

const OtpScreen: React.FC<OtpScreenProps> = ({ onBack, onVerify }) => {
  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={onBack} style={styles.backBtn}>
          <Text style={styles.iconBack}>arrow_back_ios_new</Text>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Verify Phone Number</Text>
        <View style={{ width: 44 }} />
      </View>

      <View style={styles.content}>
        <View style={styles.iconCircle}>
          <Text style={styles.iconLock}>lock_person</Text>
        </View>

        <Text style={styles.title}>Enter Authentication Code</Text>
        <Text style={styles.subtitle}>
          Enter the 6-digit code we just sent to your phone number ending in <Text style={{ color: 'white', fontWeight: '800' }}>88</Text>.
        </Text>

        <View style={styles.otpRow}>
          {[5, '', '', '', '', ''].map((val, i) => (
            <View key={i} style={[styles.otpBox, i === 1 && styles.otpBoxActive]}>
              <Text style={styles.otpText}>{val}</Text>
              {i === 1 && <View style={styles.cursor} />}
            </View>
          ))}
        </View>

        <View style={styles.timerContainer}>
          <View style={styles.timerBadge}>
            <Text style={styles.iconTimer}>timer</Text>
            <Text style={styles.timerText}>Resend code in <Text style={{ color: '#7e246c', fontWeight: '800' }}>00:45</Text></Text>
          </View>
          <TouchableOpacity disabled>
            <Text style={styles.resendDisabled}>Resend Code</Text>
          </TouchableOpacity>
        </View>

        <TouchableOpacity style={styles.primaryBtn} onPress={onVerify}>
          <Text style={styles.btnText}>Verify & Proceed</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.keypad}>
        <View style={styles.keypadGrid}>
          {[1, 2, 3, 4, 5, 6, 7, 8, 9, '', 0, 'backspace'].map((key, i) => (
            <TouchableOpacity key={i} style={styles.key}>
              {key === 'backspace' ? (
                <Text style={styles.keyIcon}>backspace</Text>
              ) : (
                <View style={{ alignItems: 'center' }}>
                  <Text style={styles.keyText}>{key}</Text>
                  {typeof key === 'number' && key > 1 && <Text style={styles.keyLetters}>ABC</Text>}
                </View>
              )}
            </TouchableOpacity>
          ))}
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#101622' },
  header: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: 16, paddingTop: 40 },
  backBtn: { width: 44, height: 44, borderRadius: 22, alignItems: 'center', justifyContent: 'center' },
  iconBack: { fontFamily: 'Material Symbols Outlined', fontSize: 24, color: 'white' },
  headerTitle: { color: 'white', fontSize: 18, fontWeight: '800' },
  content: { flex: 1, paddingHorizontal: 24, alignItems: 'center', paddingTop: 30 },
  iconCircle: { width: 80, height: 80, borderRadius: 40, backgroundColor: 'rgba(126, 36, 108, 0.1)', alignItems: 'center', justifyContent: 'center', marginBottom: 24 },
  iconLock: { fontFamily: 'Material Symbols Outlined', fontSize: 40, color: '#7e246c' },
  title: { color: 'white', fontSize: 24, fontWeight: '800', textAlign: 'center', marginBottom: 12 },
  subtitle: { color: '#94a3b8', fontSize: 14, textAlign: 'center', lineHeight: 22, paddingHorizontal: 20, marginBottom: 40 },
  otpRow: { flexDirection: 'row', gap: 8, marginBottom: 40 },
  otpBox: { width: 50, height: 60, backgroundColor: '#1c2333', borderRadius: 12, borderWidth: 1, borderColor: '#2d3748', alignItems: 'center', justifyContent: 'center' },
  otpBoxActive: { borderColor: '#7e246c', shadowColor: '#7e246c', shadowOffset: { width: 0, height: 0 }, shadowOpacity: 0.2, shadowRadius: 10 },
  otpText: { color: 'white', fontSize: 24, fontWeight: '800' },
  cursor: { width: 2, height: 28, backgroundColor: '#7e246c' },
  timerContainer: { alignItems: 'center', gap: 16, flex: 1 },
  timerBadge: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#1c2333', paddingHorizontal: 16, paddingVertical: 8, borderRadius: 20, gap: 8 },
  iconTimer: { fontFamily: 'Material Symbols Outlined', fontSize: 16, color: '#64748b' },
  timerText: { color: '#cbd5e1', fontSize: 12, fontWeight: '600' },
  resendDisabled: { color: '#64748b', fontSize: 14, fontWeight: '700', opacity: 0.5 },
  primaryBtn: { width: '100%', height: 56, backgroundColor: '#7e246c', borderRadius: 16, alignItems: 'center', justifyContent: 'center', marginBottom: 20 },
  btnText: { color: 'white', fontSize: 18, fontWeight: '800' },
  keypad: { backgroundColor: '#151515', paddingBottom: 30, paddingTop: 10 },
  keypadGrid: { flexDirection: 'row', flexWrap: 'wrap', maxWidth: 400, alignSelf: 'center' },
  key: { width: width / 3 - 10, height: 60, alignItems: 'center', justifyContent: 'center' },
  keyText: { color: 'white', fontSize: 24, fontWeight: '600' },
  keyLetters: { color: '#64748b', fontSize: 9, fontWeight: '800', marginTop: -2 },
  keyIcon: { fontFamily: 'Material Symbols Outlined', fontSize: 24, color: 'white' }
});

export default OtpScreen;
