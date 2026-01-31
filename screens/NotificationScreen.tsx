import React from 'react';
import { View, Text, ScrollView, TouchableOpacity, StyleSheet, Image } from 'react-native';

interface NotificationScreenProps {
  onBack: () => void;
}

const NotificationScreen: React.FC<NotificationScreenProps> = ({ onBack }) => {
  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={onBack} style={styles.headerIcon}>
          <Text style={styles.iconBack}>arrow_back_ios_new</Text>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Notifications</Text>
        <TouchableOpacity><Text style={styles.markAll}>Mark all</Text></TouchableOpacity>
      </View>

      <View style={styles.filterBar}>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ paddingHorizontal: 16 }}>
          {['All', 'Messages (1)', 'Updates'].map((chip, i) => (
            <TouchableOpacity key={i} style={[styles.filterChip, i === 0 && styles.filterChipActive]}>
              <Text style={[styles.chipText, i === 0 && styles.chipTextActive]}>{chip}</Text>
            </TouchableOpacity>
          ))}
        </ScrollView>
      </View>

      <ScrollView showsVerticalScrollIndicator={false}>
        <View style={styles.sectionHeader}><Text style={styles.sectionTitle}>TODAY</Text></View>
        
        <View style={styles.notificationCard}>
          <View style={styles.unreadDot} />
          <View style={styles.cardRow}>
             <View style={styles.iconContainer}><Text style={styles.iconTaxi}>local_taxi</Text></View>
             <View style={styles.cardContent}>
               <View style={styles.cardHeader}>
                  <Text style={styles.cardTitle}>Ride Request</Text>
                  <Text style={styles.cardTime}>Just now</Text>
               </View>
               <Text style={styles.cardSubtitle}>Downtown to Airport</Text>
               <Text style={styles.cardMeta}>Est. earning: $24.50 • 12.4 km</Text>
             </View>
          </View>
          <View style={styles.btnRow}>
            <TouchableOpacity style={styles.acceptBtn}><Text style={styles.btnText}>Accept</Text></TouchableOpacity>
            <TouchableOpacity style={styles.declineBtn}><Text style={styles.btnText}>Decline</Text></TouchableOpacity>
          </View>
        </View>

        <View style={styles.simpleCard}>
           <View style={styles.avatarContainer}>
             <Image source={{ uri: 'https://i.pravatar.cc/100?img=33' }} style={styles.avatar} />
             <View style={styles.iconBadge}><Text style={styles.iconChat}>chat_bubble</Text></View>
           </View>
           <View style={styles.cardContent}>
              <View style={styles.cardHeader}>
                 <Text style={styles.cardTitle}>Ali Khan</Text>
                 <Text style={styles.cardTime}>2 min ago</Text>
              </View>
              <Text style={styles.cardDesc}>I've arrived at the pickup point. Waiting...</Text>
           </View>
        </View>

        <View style={styles.simpleCard}>
           <View style={[styles.iconContainer, { backgroundColor: 'rgba(16,185,129,0.1)' }]}>
             <Text style={[styles.iconTaxi, { color: '#10b981' }]}>check_circle</Text>
           </View>
           <View style={styles.cardContent}>
              <View style={styles.cardHeader}>
                 <Text style={styles.cardTitle}>Booking Confirmed</Text>
                 <Text style={styles.cardTimeGray}>1 hr ago</Text>
              </View>
              <Text style={styles.cardDesc}>Your ride for tomorrow, Oct 24th at 08:30 AM is scheduled.</Text>
           </View>
        </View>
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#101622' },
  header: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: 16, paddingTop: 40, paddingBottom: 16, borderBottomWidth: 1, borderBottomColor: 'rgba(255,255,255,0.05)' },
  headerIcon: { width: 44, height: 44, borderRadius: 22, alignItems: 'center', justifyContent: 'center' },
  iconBack: { fontFamily: 'Material Symbols Outlined', fontSize: 24, color: 'white' },
  headerTitle: { color: 'white', fontSize: 18, fontWeight: '800' },
  markAll: { color: '#7e246c', fontSize: 14, fontWeight: '700' },
  filterBar: { paddingVertical: 12, borderBottomWidth: 1, borderBottomColor: 'rgba(255,255,255,0.05)' },
  filterChip: { paddingHorizontal: 20, height: 36, borderRadius: 18, backgroundColor: '#1c2333', justifyContent: 'center', marginRight: 10, borderWidth: 1, borderColor: 'rgba(255,255,255,0.05)' },
  filterChipActive: { backgroundColor: '#7e246c', borderColor: '#7e246c' },
  chipText: { color: '#94a3b8', fontSize: 13, fontWeight: '700' },
  chipTextActive: { color: 'white' },
  sectionHeader: { paddingHorizontal: 20, paddingTop: 24, paddingBottom: 8 },
  sectionTitle: { color: '#64748b', fontSize: 10, fontWeight: '900', letterSpacing: 2 },
  notificationCard: { backgroundColor: '#1c2333', padding: 16, borderBottomWidth: 1, borderBottomColor: 'rgba(255,255,255,0.05)', position: 'relative' },
  unreadDot: { position: 'absolute', left: 0, top: 24, width: 4, height: 16, borderTopRightRadius: 2, borderBottomRightRadius: 2, backgroundColor: '#7e246c' },
  cardRow: { flexDirection: 'row', gap: 16 },
  iconContainer: { width: 48, height: 48, borderRadius: 12, backgroundColor: 'rgba(126,36,108,0.1)', alignItems: 'center', justifyContent: 'center' },
  iconTaxi: { fontFamily: 'Material Symbols Outlined', fontSize: 24, color: '#7e246c' },
  cardContent: { flex: 1 },
  cardHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  cardTitle: { color: 'white', fontSize: 15, fontWeight: '700' },
  cardTime: { color: '#7e246c', fontSize: 10, fontWeight: '700' },
  cardTimeGray: { color: '#64748b', fontSize: 10, fontWeight: '600' },
  cardSubtitle: { color: '#cbd5e1', fontSize: 14, marginTop: 2 },
  cardMeta: { color: '#64748b', fontSize: 10, marginTop: 4 },
  btnRow: { flexDirection: 'row', gap: 12, marginTop: 16, paddingLeft: 64 },
  acceptBtn: { flex: 1, height: 36, backgroundColor: '#7e246c', borderRadius: 8, alignItems: 'center', justifyContent: 'center' },
  btnText: { color: 'white', fontSize: 12, fontWeight: '800' },
  declineBtn: { flex: 1, height: 36, backgroundColor: '#2d3748', borderRadius: 8, alignItems: 'center', justifyContent: 'center' },
  declineText: { color: '#94a3b8', fontSize: 12, fontWeight: '800' },
  simpleCard: { flexDirection: 'row', gap: 16, padding: 16, borderBottomWidth: 1, borderBottomColor: 'rgba(255,255,255,0.05)' },
  avatarContainer: { position: 'relative' },
  avatar: { width: 48, height: 48, borderRadius: 12 },
  iconBadge: { position: 'absolute', bottom: -4, right: -4, width: 20, height: 20, borderRadius: 10, backgroundColor: '#101622', alignItems: 'center', justifyContent: 'center' },
  iconChat: { fontFamily: 'Material Symbols Outlined', fontSize: 12, color: '#7e246c' },
  cardDesc: { color: '#94a3b8', fontSize: 13, marginTop: 2 },
});

export default NotificationScreen;