
import React from 'react';
import { View, Text, ScrollView, Image, TouchableOpacity, StyleSheet, Switch } from 'react-native';

interface ProfileSettingsScreenProps {
  onBack: () => void;
  onLogout: () => void;
  onTripHistoryClick: () => void;
}

const ProfileSettingsScreen: React.FC<ProfileSettingsScreenProps> = ({ onBack, onLogout, onTripHistoryClick }) => {
  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={onBack} style={styles.headerIcon}>
          <Text style={styles.icon}>arrow_back</Text>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Profile Settings</Text>
        <View style={{ width: 44 }} />
      </View>

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: 40 }}>
        <View style={styles.profileHero}>
           <View style={styles.avatarContainer}>
              <Image source={{ uri: 'https://i.pravatar.cc/150?img=11' }} style={styles.avatar} />
              <TouchableOpacity style={styles.editBadge}>
                 <Text style={styles.iconEdit}>edit</Text>
              </TouchableOpacity>
           </View>
           
           <Text style={styles.userName}>Ali Khan</Text>
           <View style={styles.verifyRow}>
              <Text style={styles.iconVerify}>verified</Text>
              <Text style={styles.verifyText}>Verified Driver</Text>
              <Text style={styles.dot}> • </Text>
              <Text style={styles.sinceText}>Since 2023</Text>
           </View>

           <View style={styles.statsBadge}>
              <Text style={styles.iconStar}>star</Text>
              <Text style={styles.statsRating}>4.8</Text>
              <Text style={styles.statsCount}>124 REVIEWS</Text>
           </View>
        </View>

        <View style={styles.statusCard}>
           <View style={styles.statusInfo}>
              <View style={styles.statusIcon}><Text style={styles.iconPulse}>online_prediction</Text></View>
              <View>
                 <Text style={styles.statusTitle}>You are Online</Text>
                 <Text style={styles.statusSub}>Receiving new requests</Text>
              </View>
           </View>
           <Switch value={true} trackColor={{ false: '#2d3748', true: '#7e246c' }} thumbColor="white" />
        </View>

        <View style={styles.settingsSection}>
           <Text style={styles.sectionTitle}>ACCOUNT DETAILS</Text>
           <View style={styles.settingsList}>
              <TouchableOpacity style={styles.settingItem}>
                 <View style={[styles.itemIcon, { backgroundColor: 'rgba(59,130,246,0.1)' }]}><Text style={[styles.iconSetting, { color: '#3b82f6' }]}>person</Text></View>
                 <View style={styles.itemContent}>
                    <Text style={styles.itemLabel}>Edit Profile</Text>
                    <Text style={styles.itemSub}>Phone, Email, Address</Text>
                 </View>
                 <Text style={styles.iconChevron}>chevron_right</Text>
              </TouchableOpacity>

              <TouchableOpacity style={styles.settingItem} onPress={onTripHistoryClick}>
                 <View style={[styles.itemIcon, { backgroundColor: 'rgba(126,36,108,0.1)' }]}><Text style={[styles.iconSetting, { color: '#7e246c' }]}>history</Text></View>
                 <View style={styles.itemContent}>
                    <Text style={styles.itemLabel}>Trip History</Text>
                    <Text style={styles.itemSub}>View your past rides</Text>
                 </View>
                 <Text style={styles.iconChevron}>chevron_right</Text>
              </TouchableOpacity>
              
              <TouchableOpacity style={styles.settingItem}>
                 <View style={[styles.itemIcon, { backgroundColor: 'rgba(168,85,247,0.1)' }]}><Text style={[styles.iconSetting, { color: '#a855f7' }]}>badge</Text></View>
                 <View style={styles.itemContent}>
                    <Text style={styles.itemLabel}>Documents & Verification</Text>
                    <Text style={[styles.itemSub, { color: '#f59e0b', fontWeight: '800' }]}>1 Document Expiring Soon</Text>
                 </View>
                 <View style={styles.alertDot} />
                 <Text style={styles.iconChevron}>chevron_right</Text>
              </TouchableOpacity>
           </View>
        </View>

        <View style={styles.settingsSection}>
           <Text style={styles.sectionTitle}>VEHICLE & SERVICE</Text>
           <View style={styles.settingsList}>
              <TouchableOpacity style={styles.settingItem}>
                 <View style={[styles.itemIcon, { backgroundColor: 'rgba(20,184,166,0.1)' }]}><Text style={[styles.iconSetting, { color: '#14b8a6' }]}>directions_car</Text></View>
                 <View style={styles.itemContent}>
                    <Text style={styles.itemLabel}>My Vehicle</Text>
                    <Text style={styles.itemSub}>Toyota Corolla • LEZ 1234</Text>
                 </View>
                 <Text style={styles.iconChevron}>chevron_right</Text>
              </TouchableOpacity>
              
              <TouchableOpacity style={styles.settingItem}>
                 <View style={[styles.itemIcon, { backgroundColor: 'rgba(16,185,129,0.1)' }]}><Text style={[styles.iconSetting, { color: '#10b981' }]}>map</Text></View>
                 <View style={styles.itemContent}>
                    <Text style={styles.itemLabel}>Service Areas</Text>
                    <Text style={styles.itemSub}>Manage routes and zones</Text>
                 </View>
                 <Text style={styles.iconChevron}>chevron_right</Text>
              </TouchableOpacity>
           </View>
        </View>

        <View style={styles.footerBtns}>
           <TouchableOpacity style={styles.logoutBtn} onPress={onLogout}>
              <Text style={styles.logoutText}>Log Out</Text>
           </TouchableOpacity>
           <TouchableOpacity style={styles.deleteBtn}>
              <Text style={styles.deleteText}>Delete Account</Text>
           </TouchableOpacity>
           <Text style={styles.version}>AsaanCar Provider v2.4.0 (Build 104)</Text>
        </View>
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#101622' },
  header: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: 16, paddingTop: 40, paddingBottom: 16, backgroundColor: 'rgba(16,22,34,0.95)', borderBottomWidth: 1, borderBottomColor: 'rgba(255,255,255,0.05)' },
  headerIcon: { width: 44, height: 44, borderRadius: 22, alignItems: 'center', justifyContent: 'center' },
  icon: { fontFamily: 'Material Symbols Outlined', fontSize: 24, color: 'white' },
  headerTitle: { color: 'white', fontSize: 18, fontWeight: '800' },
  profileHero: { alignItems: 'center', paddingVertical: 40 },
  avatarContainer: { position: 'relative' },
  avatar: { width: 110, height: 110, borderRadius: 55, borderWidth: 4, borderColor: '#1c2333' },
  editBadge: { position: 'absolute', bottom: 0, right: 0, width: 36, height: 36, borderRadius: 18, backgroundColor: '#7e246c', alignItems: 'center', justifyContent: 'center', borderWidth: 3, borderColor: '#101622' },
  iconEdit: { fontFamily: 'Material Symbols Outlined', fontSize: 18, color: 'white' },
  userName: { color: 'white', fontSize: 24, fontWeight: '800', marginTop: 16 },
  verifyRow: { flexDirection: 'row', alignItems: 'center', marginTop: 4 },
  iconVerify: { fontFamily: 'Material Symbols Outlined', fontSize: 16, color: '#7e246c', marginRight: 4 },
  verifyText: { color: '#7e246c', fontSize: 14, fontWeight: '800' },
  dot: { color: '#64748b' },
  sinceText: { color: '#64748b', fontSize: 14, fontWeight: '600' },
  statsBadge: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#1c2333', paddingHorizontal: 16, paddingVertical: 8, borderRadius: 20, marginTop: 16, gap: 6, borderWidth: 1, borderColor: 'rgba(255,255,255,0.05)' },
  iconStar: { fontFamily: 'Material Symbols Outlined', fontSize: 16, color: '#fbbf24' },
  statsRating: { color: 'white', fontSize: 14, fontWeight: '800' },
  statsCount: { color: '#64748b', fontSize: 9, fontWeight: '800', letterSpacing: 1 },
  statusCard: { marginHorizontal: 20, backgroundColor: '#1c2333', borderRadius: 24, padding: 16, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', borderWidth: 1, borderColor: 'rgba(255,255,255,0.05)' },
  statusInfo: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  statusIcon: { width: 44, height: 44, borderRadius: 12, backgroundColor: 'rgba(16,185,129,0.1)', alignItems: 'center', justifyContent: 'center' },
  iconPulse: { fontFamily: 'Material Symbols Outlined', fontSize: 24, color: '#10b981' },
  statusTitle: { color: 'white', fontSize: 15, fontWeight: '700' },
  statusSub: { color: '#64748b', fontSize: 10, fontWeight: '800', textTransform: 'uppercase' },
  settingsSection: { marginTop: 32, paddingHorizontal: 20 },
  sectionTitle: { color: '#64748b', fontSize: 10, fontWeight: '900', letterSpacing: 2, marginBottom: 12, marginLeft: 8 },
  settingsList: { backgroundColor: '#1c2333', borderRadius: 24, overflow: 'hidden', borderWidth: 1, borderColor: 'rgba(255,255,255,0.05)' },
  settingItem: { flexDirection: 'row', alignItems: 'center', padding: 16, borderBottomWidth: 1, borderBottomColor: 'rgba(255,255,255,0.05)', gap: 16 },
  itemIcon: { width: 40, height: 40, borderRadius: 12, alignItems: 'center', justifyContent: 'center' },
  iconSetting: { fontFamily: 'Material Symbols Outlined', fontSize: 22 },
  itemContent: { flex: 1 },
  itemLabel: { color: 'white', fontSize: 15, fontWeight: '700' },
  itemSub: { color: '#64748b', fontSize: 12, marginTop: 2 },
  alertDot: { width: 8, height: 8, borderRadius: 4, backgroundColor: '#f59e0b', marginRight: 8 },
  iconChevron: { fontFamily: 'Material Symbols Outlined', fontSize: 20, color: '#2d3748' },
  footerBtns: { padding: 40, alignItems: 'center', gap: 16 },
  logoutBtn: { width: '100%', height: 56, backgroundColor: '#1c2333', borderRadius: 16, alignItems: 'center', justifyContent: 'center', borderWidth: 1, borderColor: 'rgba(255,255,255,0.05)' },
  logoutText: { color: 'white', fontSize: 16, fontWeight: '800' },
  deleteBtn: { padding: 12 },
  deleteText: { color: '#f43f5e', fontSize: 14, fontWeight: '700' },
  version: { color: '#2d3748', fontSize: 10, fontWeight: '900', letterSpacing: 1, marginTop: 20 }
});

export default ProfileSettingsScreen;