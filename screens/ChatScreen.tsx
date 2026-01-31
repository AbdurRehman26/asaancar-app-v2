
import React from 'react';
import { View, Text, ScrollView, Image, TouchableOpacity, StyleSheet, TextInput, KeyboardAvoidingView, Platform } from 'react-native';

interface ChatScreenProps {
  onBack: () => void;
}

const ChatScreen: React.FC<ChatScreenProps> = ({ onBack }) => {
  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <View style={styles.headerLeft}>
          <TouchableOpacity onPress={onBack} style={styles.headerIcon}>
            <Text style={styles.iconBack}>arrow_back_ios_new</Text>
          </TouchableOpacity>
          <View style={styles.avatarWrapper}>
            <Image source={{ uri: 'https://i.pravatar.cc/100?img=12' }} style={styles.avatar} />
            <View style={styles.onlineDot} />
          </View>
          <View style={styles.userInfo}>
            <Text style={styles.userName}>Ahmed (Driver)</Text>
            <Text style={styles.userSub}>Toyota Corolla • LE-293</Text>
          </View>
        </View>
        <View style={styles.headerRight}>
          <TouchableOpacity style={styles.headerIcon}><Text style={[styles.icon, { color: '#7e246c' }]}>call</Text></TouchableOpacity>
          <TouchableOpacity style={styles.headerIcon}><Text style={styles.iconGray}>more_vert</Text></TouchableOpacity>
        </View>
      </View>

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.chatArea}>
         <View style={styles.dateLabel}><Text style={styles.dateText}>TODAY</Text></View>
         
         <View style={styles.systemMsg}><Text style={styles.systemText}>You have been matched with a driver.</Text></View>

         <View style={styles.leftMsgWrapper}>
            <Image source={{ uri: 'https://i.pravatar.cc/100?img=12' }} style={styles.miniAvatar} />
            <View style={styles.msgBubbleLeft}>
               <Text style={styles.msgText}>Hello! I am 5 minutes away.</Text>
               <Text style={styles.msgTime}>10:02 AM</Text>
            </View>
         </View>

         <View style={styles.rightMsgWrapper}>
            <View style={styles.msgBubbleRight}>
               <Text style={styles.msgTextRight}>Great, I am standing near the main gate.</Text>
               <View style={styles.timeStatus}>
                  <Text style={styles.msgTimeRight}>10:03 AM</Text>
                  <Text style={styles.iconDone}>done_all</Text>
               </View>
            </View>
         </View>

         <View style={styles.leftMsgWrapper}>
            <Image source={{ uri: 'https://i.pravatar.cc/100?img=12' }} style={styles.miniAvatar} />
            <View style={styles.msgBubbleLeft}>
               <Text style={styles.msgText}>Okay, see you soon.</Text>
               <Text style={styles.msgTime}>10:04 AM</Text>
            </View>
         </View>

         <View style={styles.rightMsgWrapper}>
            <View style={styles.locationCard}>
               <View style={styles.mapPreview}>
                  <Image source={{ uri: 'https://picsum.photos/300/150?grayscale' }} style={styles.mapImg} />
                  <View style={styles.mapOverlay}>
                    <View style={styles.mapIcon}><Text style={styles.iconPin}>location_on</Text></View>
                  </View>
               </View>
               <View style={styles.locFooter}>
                  <Text style={styles.locTitle}>Shared Location</Text>
                  <Text style={styles.iconChevron}>chevron_right</Text>
               </View>
               <View style={styles.timeStatus}>
                  <Text style={styles.msgTimeRight}>10:05 AM</Text>
                  <Text style={[styles.iconDone, { color: '#64748b' }]}>done</Text>
               </View>
            </View>
         </View>
      </ScrollView>

      <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : 'height'}>
        <View style={styles.inputBar}>
          <TouchableOpacity style={styles.addBtn}><Text style={styles.iconAdd}>add_circle</Text></TouchableOpacity>
          <View style={styles.inputContainer}>
             <TextInput placeholder="Type a message..." placeholderTextColor="#64748b" style={styles.input} />
             <TouchableOpacity><Text style={styles.iconEmoji}>sentiment_satisfied</Text></TouchableOpacity>
          </View>
          <TouchableOpacity style={styles.sendBtn}><Text style={styles.iconSend}>send</Text></TouchableOpacity>
        </View>
      </KeyboardAvoidingView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#101622' },
  header: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: 16, paddingTop: 40, paddingBottom: 12, borderBottomWidth: 1, borderBottomColor: 'rgba(255,255,255,0.05)', backgroundColor: 'rgba(16,22,34,0.95)' },
  headerLeft: { flexDirection: 'row', alignItems: 'center', flex: 1 },
  headerIcon: { width: 40, height: 40, borderRadius: 20, alignItems: 'center', justifyContent: 'center' },
  iconBack: { fontFamily: 'Material Symbols Outlined', fontSize: 20, color: 'white' },
  avatarWrapper: { position: 'relative', marginHorizontal: 8 },
  avatar: { width: 40, height: 40, borderRadius: 20 },
  onlineDot: { position: 'absolute', bottom: 0, right: 0, width: 10, height: 10, borderRadius: 5, backgroundColor: '#10b981', borderWidth: 2, borderColor: '#101622' },
  userInfo: { flex: 1 },
  userName: { color: 'white', fontSize: 14, fontWeight: '700' },
  userSub: { color: '#64748b', fontSize: 10 },
  headerRight: { flexDirection: 'row' },
  icon: { fontFamily: 'Material Symbols Outlined', fontSize: 22 },
  iconGray: { fontFamily: 'Material Symbols Outlined', fontSize: 22, color: '#94a3b8' },
  chatArea: { padding: 16, gap: 24 },
  dateLabel: { alignSelf: 'center', backgroundColor: '#1c2333', paddingHorizontal: 12, paddingVertical: 4, borderRadius: 12 },
  dateText: { color: '#64748b', fontSize: 10, fontWeight: '900', letterSpacing: 1 },
  systemMsg: { alignSelf: 'center' },
  systemText: { color: '#64748b', fontSize: 11, fontStyle: 'italic' },
  leftMsgWrapper: { flexDirection: 'row', alignItems: 'flex-end', gap: 8, maxWidth: '85%' },
  miniAvatar: { width: 32, height: 32, borderRadius: 16, marginBottom: 4 },
  msgBubbleLeft: { backgroundColor: '#1c2333', padding: 12, borderRadius: 16, borderBottomLeftRadius: 4, borderWidth: 1, borderColor: 'rgba(255,255,255,0.05)' },
  msgText: { color: 'white', fontSize: 14, lineHeight: 20 },
  msgTime: { color: '#64748b', fontSize: 9, fontWeight: '700', marginTop: 4, alignSelf: 'flex-start' },
  rightMsgWrapper: { alignSelf: 'flex-end', maxWidth: '85%' },
  msgBubbleRight: { backgroundColor: '#7e246c', padding: 12, borderRadius: 16, borderBottomRightRadius: 4 },
  msgTextRight: { color: 'white', fontSize: 14, lineHeight: 20 },
  timeStatus: { flexDirection: 'row', alignItems: 'center', alignSelf: 'flex-end', gap: 4, marginTop: 4 },
  msgTimeRight: { color: 'rgba(255,255,255,0.7)', fontSize: 9, fontWeight: '700' },
  iconDone: { fontFamily: 'Material Symbols Outlined', fontSize: 14, color: 'white' },
  locationCard: { width: 250, backgroundColor: '#7e246c', padding: 4, borderRadius: 20 },
  mapPreview: { height: 130, borderRadius: 16, overflow: 'hidden', position: 'relative' },
  mapImg: { width: '100%', height: '100%', opacity: 0.5 },
  mapOverlay: { ...StyleSheet.absoluteFillObject, alignItems: 'center', justifyContent: 'center' },
  mapIcon: { width: 40, height: 40, borderRadius: 20, backgroundColor: 'rgba(255,255,255,0.2)', alignItems: 'center', justifyContent: 'center' },
  iconPin: { fontFamily: 'Material Symbols Outlined', fontSize: 24, color: 'white' },
  locFooter: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingHorizontal: 12, paddingVertical: 8 },
  locTitle: { color: 'white', fontSize: 11, fontWeight: '800', textTransform: 'uppercase' },
  iconChevron: { fontFamily: 'Material Symbols Outlined', fontSize: 16, color: 'rgba(255,255,255,0.7)' },
  inputBar: { flexDirection: 'row', alignItems: 'flex-end', padding: 12, paddingBottom: 32, backgroundColor: '#101622', borderTopWidth: 1, borderTopColor: 'rgba(255,255,255,0.05)', gap: 8 },
  addBtn: { padding: 8 },
  iconAdd: { fontFamily: 'Material Symbols Outlined', fontSize: 32, color: '#64748b' },
  inputContainer: { flex: 1, height: 48, backgroundColor: '#1c2333', borderRadius: 24, flexDirection: 'row', alignItems: 'center', paddingHorizontal: 16, borderWidth: 1, borderColor: 'rgba(255,255,255,0.05)' },
  input: { flex: 1, color: 'white', fontSize: 14 },
  iconEmoji: { fontFamily: 'Material Symbols Outlined', fontSize: 24, color: '#64748b' },
  sendBtn: { width: 48, height: 48, borderRadius: 24, backgroundColor: '#7e246c', alignItems: 'center', justifyContent: 'center', shadowColor: '#7e246c', shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.3, shadowRadius: 8, elevation: 5 },
  iconSend: { fontFamily: 'Material Symbols Outlined', fontSize: 24, color: 'white' }
});

export default ChatScreen;
