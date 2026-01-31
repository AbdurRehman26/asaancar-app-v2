
import React from 'react';
import { View, Text, Image, TouchableOpacity, StyleSheet, ScrollView, Dimensions } from 'react-native';

interface WelcomeScreenProps {
  onGetStarted: () => void;
  onLogin: () => void;
}

const WelcomeScreen: React.FC<WelcomeScreenProps> = ({ onGetStarted, onLogin }) => {
  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <View style={styles.logoContainer}>
          <Text style={styles.iconPrimary}>local_taxi</Text>
          <Text style={styles.logoText}>AsaanCar</Text>
        </View>
        <TouchableOpacity style={styles.langButton}>
          <Text style={styles.iconSmall}>language</Text>
        </TouchableOpacity>
      </View>

      <ScrollView showsVerticalScrollIndicator={false}>
        <View style={styles.mapContainer}>
          <Image 
            source={{ uri: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBLdWGg13OmvNx2Ys6-HeCoA_u3GP9BH1zxrovOXESXqYllrhujsyxCjwBsI0WZgfqFbgvSPPjirMXcGyCHZo0-YfcgXDc7ZwUzemTW_Wd1_Amw4i4eyCzqaknsBwVKXSXNdr-DmHqQvs7EZnAfpOcpgJW_el3DcMup3Z_QNw0SxVE7DxKyf3a3YAh31sEvJTHtQ9wK4qfVu7JSCfRp_Id7o8aZKGEbBQc1mDNQv8UYf6E1AiSWkwGMFmg2UqqzDs-z0syfz4gJnV9d' }} 
            style={styles.mapImage} 
          />
          <View style={styles.badge}>
            <Text style={styles.badgeIcon}>check_circle</Text>
            <Text style={styles.badgeText}>Verified Drivers</Text>
          </View>
        </View>

        <View style={styles.content}>
          <Text style={styles.headline}>
            Safar Asaan, {'\n'}
            <Text style={{ color: '#7e246c' }}>Zindagi Asaan</Text>
          </Text>
          <Text style={styles.subtext}>
            Your daily commute, simplified. Reliable door-to-door pick & drop service without the hassle of driving.
          </Text>
        </View>

        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.cardList}>
          <View style={styles.featureCard}>
            <Image source={{ uri: 'https://picsum.photos/300/200?random=1' }} style={styles.cardImage} />
            <Text style={styles.cardTitle}>Door-to-Door</Text>
            <Text style={styles.cardDesc}>We pick you up right from your gate.</Text>
          </View>
        </ScrollView>
      </ScrollView>

      <View style={styles.footer}>
        <TouchableOpacity style={styles.primaryButton} onPress={onGetStarted}>
          <Text style={styles.primaryButtonText}>Get Started</Text>
        </TouchableOpacity>
        <View style={styles.loginRow}>
          <Text style={styles.loginLabel}>Already have an account?</Text>
          <TouchableOpacity onPress={onLogin}>
            <Text style={styles.loginLink}>Log In</Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#101622' },
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingHorizontal: 20, paddingTop: 30, paddingBottom: 10 },
  logoContainer: { flexDirection: 'row', alignItems: 'center' },
  iconPrimary: { fontFamily: 'Material Symbols Outlined', fontSize: 28, color: '#7e246c', marginRight: 8 },
  iconSmall: { fontFamily: 'Material Symbols Outlined', fontSize: 20, color: '#94a3b8' },
  logoText: { fontSize: 20, fontWeight: '800', color: 'white' },
  langButton: { width: 40, height: 40, borderRadius: 20, backgroundColor: '#1c2333', alignItems: 'center', justifyContent: 'center' },
  mapContainer: { margin: 16, height: 250, borderRadius: 20, overflow: 'hidden', backgroundColor: '#1c2333' },
  mapImage: { width: '100%', height: '100%', opacity: 0.7 },
  badge: { position: 'absolute', bottom: 16, left: 16, backgroundColor: 'rgba(16, 22, 34, 0.9)', flexDirection: 'row', alignItems: 'center', paddingHorizontal: 12, paddingVertical: 6, borderRadius: 8 },
  badgeIcon: { fontFamily: 'Material Symbols Outlined', fontSize: 14, color: '#7e246c', marginRight: 6 },
  badgeText: { color: 'white', fontSize: 10, fontWeight: '700' },
  content: { paddingHorizontal: 24, marginTop: 24, alignItems: 'center' },
  headline: { fontSize: 32, fontWeight: '900', color: 'white', textAlign: 'center', lineHeight: 38 },
  subtext: { color: '#94a3b8', fontSize: 14, textAlign: 'center', marginTop: 12, lineHeight: 22 },
  cardList: { marginTop: 24, paddingLeft: 16 },
  featureCard: { width: 240, padding: 16, backgroundColor: '#1c2333', borderRadius: 20, marginRight: 16, borderWidth: 1, borderColor: '#2d3748' },
  cardImage: { width: '100%', height: 120, borderRadius: 12, marginBottom: 12 },
  cardTitle: { color: 'white', fontSize: 16, fontWeight: '700' },
  cardDesc: { color: '#94a3b8', fontSize: 12, marginTop: 4 },
  footer: { padding: 20, paddingBottom: 30 },
  primaryButton: { backgroundColor: '#7e246c', height: 56, borderRadius: 16, alignItems: 'center', justifyContent: 'center', shadowColor: '#7e246c', shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.3, shadowRadius: 10, elevation: 8 },
  primaryButtonText: { color: 'white', fontSize: 18, fontWeight: '700' },
  loginRow: { flexDirection: 'row', justifyContent: 'center', marginTop: 16 },
  loginLabel: { color: '#94a3b8', fontSize: 14 },
  loginLink: { color: '#7e246c', fontSize: 14, fontWeight: '700', marginLeft: 6 }
});

export default WelcomeScreen;
