
import React from 'react';
import { View, Text, ScrollView, Image, TouchableOpacity, StyleSheet, Dimensions } from 'react-native';

const { width } = Dimensions.get('window');

interface OfferingDetailsScreenProps {
  onBack: () => void;
}

const OfferingDetailsScreen: React.FC<OfferingDetailsScreenProps> = ({ onBack }) => {
  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={onBack} style={styles.headerIcon}>
          <Text style={styles.icon}>arrow_back</Text>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Offering Details</Text>
        <View style={styles.headerActions}>
           <TouchableOpacity style={styles.headerIcon}><Text style={styles.iconSmall}>share</Text></TouchableOpacity>
           <TouchableOpacity style={styles.headerIcon}><Text style={styles.iconSmall}>bookmark_border</Text></TouchableOpacity>
        </View>
      </View>

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: 120 }}>
        <View style={styles.hero}>
          <Image source={{ uri: 'https://picsum.photos/600/400?random=10' }} style={styles.heroImage} />
          <View style={styles.heroOverlay}>
             <View style={styles.heroContent}>
               <View style={styles.badge}><Text style={styles.badgeText}>4 Seats Left</Text></View>
               <Text style={styles.vehicleTitle}>Toyota HiAce (2018)</Text>
             </View>
             <View style={styles.featureRow}>
               <View style={styles.featureIcon}><Text style={styles.iconFeat}>ac_unit</Text></View>
               <View style={styles.featureIcon}><Text style={styles.iconFeat}>music_note</Text></View>
             </View>
          </View>
        </View>

        <View style={styles.section}>
          <View style={styles.titleRow}>
            <View style={{ flex: 1 }}>
              <Text style={styles.mainTitle}>Home to Office Route</Text>
              <Text style={styles.subtitle}>Gulshan-e-Iqbal to II Chundrigar</Text>
            </View>
            <View style={styles.priceContainer}>
              <Text style={styles.price}>PKR 15k</Text>
              <Text style={styles.priceLabel}>/mo</Text>
            </View>
          </View>

          <View style={styles.infoGrid}>
            <View style={styles.infoChip}><Text style={styles.iconChip}>distance</Text><Text style={styles.chipText}>15 km</Text></View>
            <View style={styles.infoChip}><Text style={styles.iconChip}>schedule</Text><Text style={styles.chipText}>45 mins</Text></View>
            <View style={styles.infoChip}><Text style={styles.iconChip}>calendar_month</Text><Text style={styles.chipText}>Mon-Fri</Text></View>
          </View>
        </View>

        <View style={styles.divider} />

        <View style={styles.providerSection}>
          <View style={styles.providerInfo}>
            <Image source={{ uri: 'https://i.pravatar.cc/100?img=11' }} style={styles.avatar} />
            <View>
              <Text style={styles.providerName}>Ali Khan</Text>
              <View style={styles.ratingRow}>
                <Text style={styles.iconStar}>star</Text>
                <Text style={styles.ratingText}>4.8</Text>
                <Text style={styles.reviewsText}>(120 reviews)</Text>
              </View>
            </View>
          </View>
          <TouchableOpacity style={styles.viewProfileBtn}><Text style={styles.viewProfileText}>View Profile</Text></TouchableOpacity>
        </View>

        <View style={styles.section}>
           <Text style={styles.sectionTitle}>Route Schedule</Text>
           <View style={styles.timeline}>
             <View style={styles.timelineLine} />
             
             <View style={styles.timelineItem}>
               <View style={[styles.timelineDot, { backgroundColor: '#7e246c' }]} />
               <View style={styles.timelineContent}>
                  <Text style={styles.locationName}>Gulshan-e-Iqbal</Text>
                  <Text style={styles.locationSub}>Near Disco Bakery</Text>
                  <Text style={styles.timeText}>08:00 AM</Text>
               </View>
               <View style={styles.typeBadge}><Text style={styles.typeBadgeText}>PICKUP</Text></View>
             </View>

             <View style={styles.timelineItem}>
               <View style={[styles.timelineDot, styles.timelineDotEmpty]} />
               <View style={styles.timelineContent}>
                  <Text style={styles.locationName}>Civic Center</Text>
                  <Text style={styles.locationSub}>Main University Road</Text>
                  <Text style={styles.timeText}>08:20 AM</Text>
               </View>
               <View style={[styles.typeBadge, { backgroundColor: 'rgba(126,36,108,0.2)' }]}><Text style={[styles.typeBadgeText, { color: '#7e246c' }]}>STOP 1</Text></View>
             </View>

             <View style={styles.timelineItem}>
               <View style={[styles.timelineDot, { backgroundColor: '#f43f5e' }]} />
               <View style={styles.timelineContent}>
                  <Text style={styles.locationName}>II Chundrigar Road</Text>
                  <Text style={styles.locationSub}>Main Branch Stop</Text>
                  <Text style={styles.timeText}>08:45 AM</Text>
               </View>
               <View style={[styles.typeBadge, { backgroundColor: 'rgba(59,130,246,0.2)' }]}><Text style={[styles.typeBadgeText, { color: '#3b82f6' }]}>DROP-OFF</Text></View>
             </View>
           </View>
        </View>
      </ScrollView>

      <View style={styles.bottomBar}>
        <View style={styles.actionRow}>
           <TouchableOpacity style={[styles.subBtn, { backgroundColor: 'rgba(16,185,129,0.1)' }]}><Text style={[styles.iconAction, { color: '#10b981' }]}>chat</Text></TouchableOpacity>
           <TouchableOpacity style={[styles.subBtn, { backgroundColor: 'rgba(255,255,255,0.05)' }]}><Text style={[styles.iconAction, { color: 'white' }]}>mail</Text></TouchableOpacity>
           <TouchableOpacity style={styles.mainBtn}>
             <Text style={styles.iconMain}>call</Text>
             <Text style={styles.mainBtnText}>Call Now</Text>
           </TouchableOpacity>
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#101622' },
  header: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: 16, paddingTop: 40, paddingBottom: 16, backgroundColor: 'rgba(16,22,34,0.95)', borderBottomWidth: 1, borderBottomColor: 'rgba(255,255,255,0.05)' },
  headerIcon: { width: 44, height: 44, borderRadius: 22, alignItems: 'center', justifyContent: 'center' },
  icon: { fontFamily: 'Material Symbols Outlined', fontSize: 24, color: 'white' },
  iconSmall: { fontFamily: 'Material Symbols Outlined', fontSize: 20, color: '#94a3b8' },
  headerTitle: { color: 'white', fontSize: 18, fontWeight: '800' },
  headerActions: { flexDirection: 'row' },
  hero: { margin: 16, height: 220, borderRadius: 24, overflow: 'hidden', shadowColor: '#000', shadowOffset: { width: 0, height: 10 }, shadowOpacity: 0.5, shadowRadius: 20, elevation: 15 },
  heroImage: { width: '100%', height: '100%' },
  heroOverlay: { ...StyleSheet.absoluteFillObject, backgroundColor: 'rgba(0,0,0,0.4)', padding: 20, justifyContent: 'flex-end' },
  heroContent: { flex: 1, justifyContent: 'flex-end' },
  badge: { alignSelf: 'flex-start', backgroundColor: '#7e246c', paddingHorizontal: 8, paddingVertical: 4, borderRadius: 10, marginBottom: 8 },
  badgeText: { color: 'white', fontSize: 10, fontWeight: '800' },
  vehicleTitle: { color: 'white', fontSize: 22, fontWeight: '900' },
  featureRow: { flexDirection: 'row', gap: 10, position: 'absolute', bottom: 20, right: 20 },
  featureIcon: { width: 36, height: 36, borderRadius: 10, backgroundColor: 'rgba(255,255,255,0.2)', alignItems: 'center', justifyContent: 'center' },
  iconFeat: { fontFamily: 'Material Symbols Outlined', fontSize: 18, color: 'white' },
  section: { padding: 20 },
  titleRow: { flexDirection: 'row', justifyContent: 'space-between' },
  mainTitle: { color: 'white', fontSize: 24, fontWeight: '800' },
  subtitle: { color: '#94a3b8', fontSize: 14, marginTop: 4 },
  priceContainer: { alignItems: 'flex-end' },
  price: { color: '#7e246c', fontSize: 22, fontWeight: '900' },
  priceLabel: { color: '#64748b', fontSize: 12 },
  infoGrid: { flexDirection: 'row', gap: 12, marginTop: 24 },
  infoChip: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#1c2333', paddingHorizontal: 12, paddingVertical: 8, borderRadius: 20, borderWidth: 1, borderColor: 'rgba(255,255,255,0.05)', gap: 8 },
  iconChip: { fontFamily: 'Material Symbols Outlined', fontSize: 16, color: '#64748b' },
  chipText: { color: '#cbd5e1', fontSize: 12, fontWeight: '700' },
  divider: { height: 1, backgroundColor: 'rgba(255,255,255,0.05)', marginHorizontal: 20 },
  providerSection: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', padding: 20 },
  providerInfo: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  avatar: { width: 50, height: 50, borderRadius: 25, borderWidth: 2, borderColor: '#7e246c' },
  providerName: { color: 'white', fontSize: 16, fontWeight: '700' },
  ratingRow: { flexDirection: 'row', alignItems: 'center', gap: 4 },
  iconStar: { fontFamily: 'Material Symbols Outlined', fontSize: 14, color: '#fbbf24' },
  ratingText: { color: 'white', fontSize: 12, fontWeight: '800' },
  reviewsText: { color: '#64748b', fontSize: 12 },
  viewProfileBtn: { backgroundColor: 'rgba(126,36,108,0.1)', paddingHorizontal: 16, paddingVertical: 8, borderRadius: 12 },
  viewProfileText: { color: '#7e246c', fontSize: 13, fontWeight: '800' },
  sectionTitle: { color: 'white', fontSize: 18, fontWeight: '800', marginBottom: 24 },
  timeline: { paddingLeft: 8 },
  timelineLine: { position: 'absolute', left: 19, top: 10, bottom: 10, width: 2, borderStyle: 'dashed', borderWidth: 1, borderColor: '#2d3748' },
  timelineItem: { flexDirection: 'row', marginBottom: 40, alignItems: 'flex-start' },
  timelineDot: { width: 24, height: 24, borderRadius: 12, borderWidth: 4, borderColor: '#101622', zIndex: 1, marginRight: 20 },
  timelineDotEmpty: { backgroundColor: '#1c2333', borderWidth: 2, borderColor: '#7e246c' },
  timelineContent: { flex: 1 },
  locationName: { color: 'white', fontSize: 16, fontWeight: '700' },
  locationSub: { color: '#64748b', fontSize: 12, marginTop: 2 },
  timeText: { color: '#7e246c', fontSize: 12, fontWeight: '800', marginTop: 4 },
  typeBadge: { paddingHorizontal: 8, paddingVertical: 2, borderRadius: 4, backgroundColor: 'rgba(16,185,129,0.2)' },
  typeBadgeText: { color: '#10b981', fontSize: 9, fontWeight: '900', letterSpacing: 1 },
  bottomBar: { position: 'absolute', bottom: 0, left: 0, right: 0, padding: 16, paddingBottom: 32, backgroundColor: 'rgba(16,22,34,0.95)', borderTopWidth: 1, borderTopColor: 'rgba(255,255,255,0.05)' },
  actionRow: { flexDirection: 'row', gap: 12 },
  subBtn: { width: 56, height: 56, borderRadius: 16, alignItems: 'center', justifyContent: 'center' },
  iconAction: { fontFamily: 'Material Symbols Outlined', fontSize: 24 },
  mainBtn: { flex: 1, height: 56, backgroundColor: '#7e246c', borderRadius: 16, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 10, shadowColor: '#7e246c', shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.3, shadowRadius: 10, elevation: 8 },
  iconMain: { fontFamily: 'Material Symbols Outlined', fontSize: 24, color: 'white' },
  mainBtnText: { color: 'white', fontSize: 18, fontWeight: '800' }
});

export default OfferingDetailsScreen;