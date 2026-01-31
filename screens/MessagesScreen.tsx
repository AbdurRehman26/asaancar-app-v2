
import React from 'react';
import { View, Text, ScrollView, Image, TouchableOpacity, StyleSheet, TextInput } from 'react-native';

interface MessagesScreenProps {
  onBack: () => void;
  onChatSelect: () => void;
}

const MessagesScreen: React.FC<MessagesScreenProps> = ({ onBack, onChatSelect }) => {
  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Messages</Text>
        <TouchableOpacity style={styles.editBtn}>
          <Text style={styles.iconEdit}>edit_square</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.searchSection}>
        <View style={styles.searchBar}>
          <Text style={styles.iconSearch}>search</Text>
          <TextInput placeholder="Search conversations..." placeholderTextColor="#64748b" style={styles.searchInput} />
        </View>
      </View>

      <View style={styles.filterBar}>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ paddingHorizontal: 16 }}>
          {['All', 'Drivers', 'Passengers', 'Support'].map((chip, i) => (
            <TouchableOpacity key={i} style={[styles.filterChip, i === 0 && styles.filterChipActive]}>
              <Text style={[styles.chipText, i === 0 && styles.chipTextActive]}>{chip}</Text>
            </TouchableOpacity>
          ))}
        </ScrollView>
      </View>

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: 100 }}>
        <TouchableOpacity style={styles.chatRow} onPress={onChatSelect}>
           <View style={styles.avatarWrapper}>
              <Image source={{ uri: 'https://i.pravatar.cc/150?img=12' }} style={styles.avatar} />
              <View style={styles.onlineDot} />
           </View>
           <View style={styles.chatInfo}>
              <View style={styles.chatHeader}>
                 <View style={styles.nameRow}>
                    <Text style={styles.name}>Ahmed Khan</Text>
                    <View style={styles.roleBadge}><Text style={styles.roleText}>DRIVER</Text></View>
                 </View>
                 <Text style={styles.timeActive}>2 min ago</Text>
              </View>
              <View style={styles.msgRow}>
                 <Text style={styles.lastMsg} numberOfLines={1}>I have arrived at the pickup point.</Text>
                 <View style={styles.unreadBadge}><Text style={styles.unreadText}>1</Text></View>
              </View>
              <Text style={styles.rideId}><Text style={styles.iconRide}>local_taxi</Text> Ride #4521</Text>
           </View>
        </TouchableOpacity>

        <TouchableOpacity style={[styles.chatRow, { opacity: 0.7 }]}>
           <View style={styles.avatarWrapper}>
              {/* Fixed: Removed invalid 'grayscale' property */}
              <Image source={{ uri: 'https://i.pravatar.cc/150?img=26' }} style={styles.avatar} />
           </View>
           <View style={styles.chatInfo}>
              <View style={styles.chatHeader}>
                 <View style={styles.nameRow}>
                    <Text style={styles.name}>Sarah J.</Text>
                    <View style={[styles.roleBadge, { backgroundColor: '#2d3748' }]}><Text style={[styles.roleText, { color: '#94a3b8' }]}>PASSENGER</Text></View>
                 </View>
                 <Text style={styles.time}>10:45 AM</Text>
              </View>
              <Text style={styles.lastMsg}>Great, thank you! See you soon.</Text>
           </View>
        </TouchableOpacity>
      </ScrollView>

      <View style={styles.bottomNav}>
        <TouchableOpacity style={styles.navItem}><Text style={styles.iconNav}>home</Text><Text style={styles.navText}>Home</Text></TouchableOpacity>
        <TouchableOpacity style={styles.navItem}><Text style={styles.iconNav}>search</Text><Text style={styles.navText}>Browse</Text></TouchableOpacity>
        <TouchableOpacity style={styles.navItem}><Text style={[styles.iconNav, { color: '#7e246c' }]}>chat_bubble</Text><Text style={[styles.navText, { color: '#7e246c' }]}>Chats</Text></TouchableOpacity>
        <TouchableOpacity style={styles.navItem}><Text style={styles.iconNav}>person</Text><Text style={styles.navText}>Profile</Text></TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#101622' },
  header: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: 20, paddingTop: 40, paddingBottom: 16 },
  headerTitle: { color: 'white', fontSize: 28, fontWeight: '800' },
  editBtn: { width: 40, height: 40, borderRadius: 20, backgroundColor: 'rgba(126,36,108,0.1)', alignItems: 'center', justifyContent: 'center' },
  iconEdit: { fontFamily: 'Material Symbols Outlined', fontSize: 24, color: '#7e246c' },
  searchSection: { paddingHorizontal: 16, marginBottom: 12 },
  searchBar: { height: 48, backgroundColor: '#1c2333', borderRadius: 12, flexDirection: 'row', alignItems: 'center', paddingHorizontal: 16, borderWidth: 1, borderColor: 'rgba(255,255,255,0.05)' },
  iconSearch: { fontFamily: 'Material Symbols Outlined', fontSize: 20, color: '#64748b', marginRight: 12 },
  searchInput: { flex: 1, color: 'white', fontSize: 14 },
  filterBar: { paddingVertical: 12, borderBottomWidth: 1, borderBottomColor: 'rgba(255,255,255,0.05)' },
  filterChip: { paddingHorizontal: 20, height: 36, borderRadius: 18, backgroundColor: '#1c2333', justifyContent: 'center', marginRight: 10 },
  filterChipActive: { backgroundColor: '#7e246c' },
  chipText: { color: '#94a3b8', fontSize: 13, fontWeight: '700' },
  chipTextActive: { color: 'white' },
  chatRow: { flexDirection: 'row', padding: 16, gap: 16, borderBottomWidth: 1, borderBottomColor: 'rgba(255,255,255,0.05)' },
  avatarWrapper: { position: 'relative' },
  avatar: { width: 56, height: 56, borderRadius: 28 },
  onlineDot: { position: 'absolute', bottom: 0, right: 0, width: 14, height: 14, borderRadius: 7, backgroundColor: '#10b981', borderWidth: 2, borderColor: '#101622' },
  chatInfo: { flex: 1, justifyContent: 'center' },
  chatHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 4 },
  nameRow: { flexDirection: 'row', alignItems: 'center', gap: 8, flex: 1 },
  name: { color: 'white', fontSize: 16, fontWeight: '700' },
  roleBadge: { backgroundColor: 'rgba(126,36,108,0.1)', paddingHorizontal: 6, paddingVertical: 2, borderRadius: 4 },
  roleText: { color: '#7e246c', fontSize: 9, fontWeight: '900' },
  timeActive: { color: '#7e246c', fontSize: 10, fontWeight: '700' },
  time: { color: '#64748b', fontSize: 10, fontWeight: '600' },
  msgRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  lastMsg: { color: '#cbd5e1', fontSize: 14, flex: 1, marginRight: 8 },
  unreadBadge: { width: 20, height: 20, borderRadius: 10, backgroundColor: '#7e246c', alignItems: 'center', justifyContent: 'center' },
  unreadText: { color: 'white', fontSize: 10, fontWeight: '900' },
  rideId: { color: '#64748b', fontSize: 10, fontWeight: '700', marginTop: 4, textTransform: 'uppercase' },
  iconRide: { fontFamily: 'Material Symbols Outlined', fontSize: 12 },
  bottomNav: { position: 'absolute', bottom: 0, left: 0, right: 0, height: 80, backgroundColor: '#1c2333', flexDirection: 'row', justifyContent: 'space-around', alignItems: 'center', borderTopWidth: 1, borderTopColor: 'rgba(255,255,255,0.05)', paddingBottom: 20 },
  navItem: { alignItems: 'center' },
  iconNav: { fontFamily: 'Material Symbols Outlined', fontSize: 24, color: '#64748b' },
  navText: { fontSize: 10, fontWeight: '700', color: '#64748b', marginTop: 4 }
});

export default MessagesScreen;