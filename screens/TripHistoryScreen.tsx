
import React from 'react';
import { View, Text, ScrollView, TouchableOpacity, StyleSheet, Image } from 'react-native';

interface TripHistoryScreenProps {
  onBack: () => void;
}

const dummyHistory = [
  {
    id: 'TRIP-4521',
    date: 'Oct 22, 2024',
    time: '08:00 AM',
    from: 'Gulshan-e-Iqbal, Block 4',
    to: 'I.I Chundrigar Road',
    price: 150,
    status: 'Completed',
    provider: 'Ahmed Khan',
    avatar: 'https://i.pravatar.cc/100?img=12'
  },
  {
    id: 'TRIP-4498',
    date: 'Oct 21, 2024',
    time: '05:30 PM',
    from: 'Clifton Tower, Do Talwar',
    to: 'North Nazimabad, Block H',
    price: 180,
    status: 'Completed',
    provider: 'Sarah J.',
    avatar: 'https://i.pravatar.cc/100?img=26'
  },
  {
    id: 'TRIP-4310',
    date: 'Oct 18, 2024',
    time: '09:00 AM',
    from: 'DHA Phase 6',
    to: 'Bahria Town Karachi',
    price: 450,
    status: 'Canceled',
    provider: 'Ali Khan',
    avatar: 'https://i.pravatar.cc/100?img=11'
  }
];

const TripHistoryScreen: React.FC<TripHistoryScreenProps> = ({ onBack }) => {
  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={onBack} style={styles.headerIcon}>
          <Text style={styles.iconBack}>arrow_back_ios_new</Text>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Trip History</Text>
        <TouchableOpacity style={styles.headerIcon}><Text style={styles.iconMore}>filter_list</Text></TouchableOpacity>
      </View>

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.listContent}>
        {dummyHistory.map((trip) => (
          <TouchableOpacity key={trip.id} style={styles.tripCard}>
            <View style={styles.cardHeader}>
              <View style={styles.dateInfo}>
                <Text style={styles.tripDate}>{trip.date}</Text>
                <Text style={styles.tripId}>{trip.id}</Text>
              </View>
              <View style={[styles.statusBadge, trip.status === 'Canceled' && styles.statusBadgeCanceled]}>
                <Text style={[styles.statusText, trip.status === 'Canceled' && styles.statusTextCanceled]}>{trip.status}</Text>
              </View>
            </View>

            <View style={styles.routeSection}>
              <View style={styles.timelineLine} />
              <View style={styles.routePoint}>
                <View style={[styles.dot, { backgroundColor: '#7e246c' }]} />
                <View style={styles.pointDetails}>
                  <Text style={styles.pointTime}>{trip.time}</Text>
                  <Text style={styles.pointName} numberOfLines={1}>{trip.from}</Text>
                </View>
              </View>
              <View style={[styles.routePoint, { marginTop: 12 }]}>
                <View style={[styles.dot, styles.dotEmpty]} />
                <View style={styles.pointDetails}>
                  <Text style={[styles.pointTime, { color: '#f43f5e' }]}>Drop-off</Text>
                  <Text style={styles.pointName} numberOfLines={1}>{trip.to}</Text>
                </View>
              </View>
            </View>

            <View style={styles.divider} />

            <View style={styles.cardFooter}>
               <View style={styles.providerInfo}>
                 <Image source={{ uri: trip.avatar }} style={styles.miniAvatar} />
                 <Text style={styles.providerName}>{trip.provider}</Text>
               </View>
               <View style={styles.priceInfo}>
                 <Text style={styles.priceLabel}>Price</Text>
                 <Text style={styles.priceValue}>PKR {trip.price}</Text>
               </View>
            </View>
          </TouchableOpacity>
        ))}
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#101622' },
  header: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: 16, paddingTop: 40, paddingBottom: 16, borderBottomWidth: 1, borderBottomColor: 'rgba(255,255,255,0.05)' },
  headerIcon: { width: 44, height: 44, borderRadius: 22, alignItems: 'center', justifyContent: 'center' },
  iconBack: { fontFamily: 'Material Symbols Outlined', fontSize: 24, color: 'white' },
  iconMore: { fontFamily: 'Material Symbols Outlined', fontSize: 24, color: '#94a3b8' },
  headerTitle: { color: 'white', fontSize: 18, fontWeight: '800' },
  listContent: { padding: 16, gap: 16, paddingBottom: 40 },
  tripCard: { backgroundColor: '#1c2333', borderRadius: 24, padding: 16, borderWidth: 1, borderColor: 'rgba(255,255,255,0.05)' },
  cardHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 16 },
  dateInfo: { gap: 2 },
  tripDate: { color: 'white', fontSize: 16, fontWeight: '700' },
  tripId: { color: '#64748b', fontSize: 10, fontWeight: '800', letterSpacing: 1 },
  statusBadge: { backgroundColor: 'rgba(16,185,129,0.1)', paddingHorizontal: 10, paddingVertical: 4, borderRadius: 12 },
  statusBadgeCanceled: { backgroundColor: 'rgba(244,63,94,0.1)' },
  statusText: { color: '#10b981', fontSize: 10, fontWeight: '900', textTransform: 'uppercase' },
  statusTextCanceled: { color: '#f43f5e' },
  routeSection: { marginVertical: 8, paddingLeft: 4 },
  timelineLine: { position: 'absolute', left: 8, top: 12, bottom: 12, width: 2, borderStyle: 'dashed', borderWidth: 1, borderColor: '#2d3748' },
  routePoint: { flexDirection: 'row', alignItems: 'center', gap: 16 },
  dot: { width: 10, height: 10, borderRadius: 5, zIndex: 1 },
  dotEmpty: { backgroundColor: 'transparent', borderWidth: 2, borderColor: '#f43f5e' },
  pointDetails: { flex: 1 },
  pointTime: { color: '#7e246c', fontSize: 10, fontWeight: '800' },
  pointName: { color: '#cbd5e1', fontSize: 13, fontWeight: '600', marginTop: 2 },
  divider: { height: 1, backgroundColor: 'rgba(255,255,255,0.05)', marginVertical: 16 },
  cardFooter: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  providerInfo: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  miniAvatar: { width: 28, height: 28, borderRadius: 14 },
  providerName: { color: '#94a3b8', fontSize: 12, fontWeight: '600' },
  priceInfo: { alignItems: 'flex-end' },
  priceLabel: { color: '#64748b', fontSize: 10, fontWeight: '700' },
  priceValue: { color: 'white', fontSize: 15, fontWeight: '800' }
});

export default TripHistoryScreen;