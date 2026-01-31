
import React from 'react';
import { View, Text, TouchableOpacity, ScrollView, StyleSheet, Image, TextInput } from 'react-native';

interface BrowseScreenProps {
  onOfferingSelect: () => void;
  onCreateClick: () => void;
  onProfileClick: () => void;
  onNotifyClick: () => void;
  onChatClick: () => void;
}

const offerings = [
  {
    id: '1',
    provider: 'Ahmed K.',
    rating: 4.8,
    rides: 120,
    from: 'North Nazimabad, Block H',
    to: 'Clifton Tower, Do Talwar',
    time: '07:30 AM',
    dropTime: '08:30 AM',
    price: 12000,
    vehicle: 'Honda City 2018 (White)',
    ac: true,
    avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBnmPxDoMwBxUhceDiG3-TM9uMSiNXoAzsrmqgsBkwxIXJnTjqfTV8h4IMzQvmNFlBaoim1xvcmonYeYNFgS9mQhy0WAGHBnfetwBnhX9FmbyD6RJF3_6WgjvtfLGLu7q7CUhKTnsqFGYlGN7cThezLmA7P7vw_p8vEyehzcw4McF-Xhpl13P_DOFfsgc5RFldR3n06JxMBchkSMy6wIGmFcBNm2_Qq0NPZf0A1XR1UkLs8G1tn8GgW3Adl6j-LXHqgOb7bqYO-ICbd'
  }
];

const BrowseScreen: React.FC<BrowseScreenProps> = ({ onOfferingSelect, onCreateClick, onProfileClick, onNotifyClick, onChatClick }) => {
  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Find Your Commute</Text>
        <View style={styles.headerActions}>
          <TouchableOpacity onPress={onNotifyClick} style={styles.iconBtn}>
            <Text style={styles.icon}>notifications</Text>
            <View style={styles.dot} />
          </TouchableOpacity>
        </View>
      </View>

      <View style={styles.searchBar}>
        <Text style={styles.iconGray}>search</Text>
        <TextInput 
          placeholder="Search pick-up or drop-off..." 
          placeholderTextColor="#64748b" 
          style={styles.searchInput}
        />
      </View>

      <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.filterList}>
        {['All', 'Morning Shift', 'Evening Shift', 'Female Only'].map((f, i) => (
          <TouchableOpacity key={i} style={[styles.filterChip, i === 0 && styles.activeChip]}>
            <Text style={[styles.chipText, i === 0 && styles.activeChipText]}>{f}</Text>
          </TouchableOpacity>
        ))}
      </ScrollView>

      <ScrollView style={styles.main} showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: 100 }}>
        {offerings.map(item => (
          <TouchableOpacity key={item.id} style={styles.card} onPress={onOfferingSelect}>
            <View style={styles.cardHeader}>
              <View style={styles.userInfo}>
                <Image source={{ uri: item.avatar }} style={styles.avatar} />
                <View>
                  <Text style={styles.userName}>{item.provider}</Text>
                  <View style={styles.ratingRow}>
                    <Text style={styles.star}>star</Text>
                    <Text style={styles.ratingText}>{item.rating}</Text>
                    <Text style={styles.subtext}> • {item.rides} rides</Text>
                  </View>
                </View>
              </View>
              <View style={styles.priceContainer}>
                <Text style={styles.priceText}>PKR {item.price / 1000}k</Text>
                <Text style={styles.priceSub}>/ month</Text>
              </View>
            </View>

            <View style={styles.routeBox}>
              <View style={styles.routeLine} />
              <View style={styles.routePoint}>
                <View style={[styles.dotSmall, { backgroundColor: '#7e246c' }]} />
                <View style={styles.pointContent}>
                  <Text style={styles.pointLabel}>{item.time} - PICK-UP</Text>
                  <Text style={styles.pointName}>{item.from}</Text>
                </View>
              </View>
              <View style={[styles.routePoint, { marginTop: 16 }]}>
                <View style={[styles.dotSmall, { borderColor: '#7e246c', backgroundColor: 'transparent', borderWidth: 1 }]} />
                <View style={styles.pointContent}>
                  <Text style={[styles.pointLabel, { color: '#f43f5e' }]}>{item.dropTime} - DROP-OFF</Text>
                  <Text style={styles.pointName}>{item.to}</Text>
                </View>
              </View>
            </View>

            <View style={styles.actionRow}>
               <TouchableOpacity style={styles.actionBtn}><Text style={styles.actionIcon}>chat</Text></TouchableOpacity>
               <TouchableOpacity style={styles.actionBtn}><Text style={[styles.actionIcon, { color: '#c026d3' }]}>forum</Text></TouchableOpacity>
               <TouchableOpacity style={styles.callBtn}>
                 <Text style={styles.callIcon}>call</Text>
                 <Text style={styles.callText}>Call Now</Text>
               </TouchableOpacity>
            </View>
          </TouchableOpacity>
        ))}
      </ScrollView>

      <TouchableOpacity style={styles.fab} onPress={onCreateClick}>
        <Text style={styles.iconFab}>add</Text>
      </TouchableOpacity>

      <View style={styles.bottomNav}>
        <TouchableOpacity style={styles.navItem}><Text style={[styles.iconNav, { color: '#7e246c' }]}>home</Text><Text style={[styles.navText, { color: '#7e246c' }]}>Home</Text></TouchableOpacity>
        <TouchableOpacity style={styles.navItem}><Text style={styles.iconNav}>search</Text><Text style={styles.navText}>Browse</Text></TouchableOpacity>
        <TouchableOpacity onPress={onChatClick} style={styles.navItem}><Text style={styles.iconNav}>chat_bubble</Text><Text style={styles.navText}>Chats</Text></TouchableOpacity>
        <TouchableOpacity onPress={onProfileClick} style={styles.navItem}><Text style={styles.iconNav}>person</Text><Text style={styles.navText}>Profile</Text></TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#101622' },
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', padding: 20, paddingTop: 30 },
  headerTitle: { color: 'white', fontSize: 18, fontWeight: '800' },
  headerActions: { flexDirection: 'row' },
  iconBtn: { width: 40, height: 40, borderRadius: 20, backgroundColor: '#1c2333', alignItems: 'center', justifyContent: 'center' },
  icon: { fontFamily: 'Material Symbols Outlined', fontSize: 24, color: '#94a3b8' },
  // Fixed: 'borderWeight' changed to 'borderWidth'
  dot: { position: 'absolute', top: 10, right: 10, width: 8, height: 8, borderRadius: 4, backgroundColor: '#ef4444', borderWidth: 2, borderColor: '#101622' },
  searchBar: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#1c2333', marginHorizontal: 16, paddingHorizontal: 16, height: 50, borderRadius: 12, borderWidth: 1, borderColor: 'rgba(255,255,255,0.05)' },
  iconGray: { fontFamily: 'Material Symbols Outlined', fontSize: 20, color: '#64748b', marginRight: 10 },
  searchInput: { flex: 1, color: 'white', fontSize: 14 },
  filterList: { paddingLeft: 16, marginTop: 12, maxHeight: 40 },
  filterChip: { paddingHorizontal: 16, height: 36, borderRadius: 18, backgroundColor: '#1c2333', justifyContent: 'center', marginRight: 8, borderWidth: 1, borderColor: 'rgba(255,255,255,0.05)' },
  activeChip: { backgroundColor: '#7e246c' },
  chipText: { color: '#94a3b8', fontSize: 13, fontWeight: '600' },
  activeChipText: { color: 'white' },
  main: { flex: 1, padding: 16 },
  card: { backgroundColor: '#1c2333', borderRadius: 24, padding: 16, marginBottom: 16, borderWidth: 1, borderColor: 'rgba(255,255,255,0.05)' },
  cardHeader: { flexDirection: 'row', justifyContent: 'space-between' },
  userInfo: { flexDirection: 'row', alignItems: 'center' },
  avatar: { width: 48, height: 48, borderRadius: 24, marginRight: 12, backgroundColor: '#2d3748' },
  userName: { color: 'white', fontSize: 16, fontWeight: '700' },
  ratingRow: { flexDirection: 'row', alignItems: 'center', marginTop: 2 },
  star: { fontFamily: 'Material Symbols Outlined', fontSize: 14, color: '#fbbf24' },
  ratingText: { color: '#fbbf24', fontSize: 12, fontWeight: '700', marginLeft: 4 },
  subtext: { color: '#64748b', fontSize: 12 },
  priceContainer: { alignItems: 'flex-end' },
  priceText: { color: '#7e246c', fontSize: 18, fontWeight: '800' },
  priceSub: { color: '#64748b', fontSize: 10 },
  routeBox: { backgroundColor: 'rgba(0,0,0,0.2)', padding: 12, borderRadius: 16, marginTop: 16 },
  routeLine: { position: 'absolute', left: 23, top: 25, bottom: 25, width: 2, borderStyle: 'dashed', borderWidth: 1, borderColor: '#2d3748' },
  routePoint: { flexDirection: 'row', alignItems: 'center' },
  dotSmall: { width: 10, height: 10, borderRadius: 5, marginRight: 15, zIndex: 1 },
  pointContent: { flex: 1 },
  pointLabel: { fontSize: 9, fontWeight: '800', color: '#10b981' },
  pointName: { color: 'white', fontSize: 13, fontWeight: '600' },
  actionRow: { flexDirection: 'row', marginTop: 20, gap: 10 },
  actionBtn: { flex: 1, height: 48, borderRadius: 12, backgroundColor: '#2d3748', alignItems: 'center', justifyContent: 'center' },
  actionIcon: { fontFamily: 'Material Symbols Outlined', fontSize: 22, color: '#10b981' },
  callBtn: { flex: 2, height: 48, borderRadius: 12, backgroundColor: '#7e246c', flexDirection: 'row', alignItems: 'center', justifyContent: 'center' },
  callIcon: { fontFamily: 'Material Symbols Outlined', fontSize: 20, color: 'white', marginRight: 8 },
  callText: { color: 'white', fontWeight: '700', fontSize: 14 },
  fab: { position: 'absolute', bottom: 100, right: 20, width: 56, height: 56, borderRadius: 28, backgroundColor: 'white', alignItems: 'center', justifyContent: 'center', shadowColor: '#000', shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.3, shadowRadius: 5, elevation: 10 },
  iconFab: { fontFamily: 'Material Symbols Outlined', fontSize: 32, color: '#101622' },
  bottomNav: { position: 'absolute', bottom: 0, left: 0, right: 0, height: 80, backgroundColor: '#1c2333', flexDirection: 'row', justifyContent: 'space-around', alignItems: 'center', borderTopWidth: 1, borderTopColor: 'rgba(255,255,255,0.05)' },
  navItem: { alignItems: 'center' },
  iconNav: { fontFamily: 'Material Symbols Outlined', fontSize: 24, color: '#64748b' },
  navText: { fontSize: 10, fontWeight: '700', color: '#64748b', marginTop: 4 }
});

export default BrowseScreen;
