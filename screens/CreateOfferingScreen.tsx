import React, { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, TextInput, ScrollView } from 'react-native';

interface CreateOfferingScreenProps {
  onBack: () => void;
  onFinish: () => void;
}

const CreateOfferingScreen: React.FC<CreateOfferingScreenProps> = ({ onBack, onFinish }) => {
  const [step, setStep] = useState(1);

  const next = () => {
    if (step < 4) setStep(step + 1);
    else onFinish();
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={onBack} style={styles.backBtn}><Text style={styles.icon}>arrow_back</Text></TouchableOpacity>
        <Text style={styles.headerTitle}>Create Offering</Text>
        <TouchableOpacity onPress={onBack}><Text style={styles.cancelText}>Cancel</Text></TouchableOpacity>
      </View>

      <View style={styles.progressContainer}>
        <View style={styles.progressInfo}>
           <Text style={styles.stepTitle}>STEP {step}: {step === 1 ? 'ROUTE' : step === 2 ? 'SCHEDULE' : step === 3 ? 'VEHICLE' : 'PRICING'}</Text>
           <Text style={styles.stepFraction}>{step} of 4</Text>
        </View>
        <View style={styles.progressBar}>
           {[1,2,3,4].map(s => (
             <View key={s} style={[styles.progressDot, s <= step && styles.progressDotActive]} />
           ))}
        </View>
      </View>

      <ScrollView style={styles.main} showsVerticalScrollIndicator={false}>
        {step === 1 && (
          <View style={styles.stepView}>
            <Text style={styles.label}>Pick-up Point</Text>
            <View style={styles.inputBox}>
              <Text style={styles.iconIn}>radio_button_checked</Text>
              <TextInput placeholder="e.g. Home (DHA Phase 6)" placeholderTextColor="#64748b" style={styles.input} />
            </View>
            <Text style={[styles.label, { marginTop: 24 }]}>Drop-off Point</Text>
            <View style={styles.inputBox}>
              <Text style={[styles.iconIn, { color: '#f43f5e' }]}>location_on</Text>
              <TextInput placeholder="e.g. Office (I.I Chundrigar)" placeholderTextColor="#64748b" style={styles.input} />
            </View>
          </View>
        )}

        {step === 2 && (
          <View style={styles.stepView}>
            <Text style={styles.label}>Departure Time</Text>
            <View style={styles.inputBox}>
              <Text style={styles.iconIn}>schedule</Text>
              <TextInput placeholder="e.g. 08:30 AM" placeholderTextColor="#64748b" style={styles.input} />
            </View>
            <Text style={[styles.label, { marginTop: 24 }]}>Operational Days</Text>
            <View style={styles.chipRow}>
              {['Mon', 'Tue', 'Wed', 'Thu', 'Fri'].map(day => (
                <TouchableOpacity key={day} style={styles.activeDayChip}><Text style={styles.activeDayText}>{day}</Text></TouchableOpacity>
              ))}
              {['Sat', 'Sun'].map(day => (
                <TouchableOpacity key={day} style={styles.dayChip}><Text style={styles.dayText}>{day}</Text></TouchableOpacity>
              ))}
            </View>
          </View>
        )}

        {step === 3 && (
          <View style={styles.stepView}>
            <Text style={styles.label}>Vehicle Model</Text>
            <View style={styles.inputBox}>
              <Text style={styles.iconIn}>directions_car</Text>
              <TextInput placeholder="e.g. Toyota Corolla 2022" placeholderTextColor="#64748b" style={styles.input} />
            </View>
            <Text style={[styles.label, { marginTop: 24 }]}>Total Seats</Text>
            <View style={styles.inputBox}>
              <Text style={styles.iconIn}>groups</Text>
              <TextInput placeholder="e.g. 4 Seats" keyboardType="numeric" placeholderTextColor="#64748b" style={styles.input} />
            </View>
          </View>
        )}

        {step === 4 && (
          <View style={styles.stepView}>
            <Text style={styles.label}>Monthly Price (PKR)</Text>
            <View style={[styles.inputBox, { height: 80, borderBottomWidth: 2, borderBottomColor: '#7e246c' }]}>
               <Text style={styles.currency}>PKR</Text>
               <TextInput keyboardType="numeric" placeholder="12,000" placeholderTextColor="#64748b" style={styles.priceInput} />
            </View>
            <Text style={styles.helper}>Set a reasonable monthly price per seat.</Text>
          </View>
        )}
      </ScrollView>

      <View style={styles.footer}>
        <TouchableOpacity style={styles.nextBtn} onPress={next}>
          <Text style={styles.nextText}>{step === 4 ? 'Review & Publish' : 'Continue'}</Text>
          <Text style={styles.iconNext}>arrow_forward</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#101622' },
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', padding: 20, borderBottomWidth: 1, borderBottomColor: 'rgba(255,255,255,0.05)' },
  backBtn: { width: 40, height: 40, borderRadius: 20, alignItems: 'center', justifyContent: 'center' },
  icon: { fontFamily: 'Material Symbols Outlined', fontSize: 24, color: 'white' },
  headerTitle: { color: 'white', fontSize: 18, fontWeight: '700' },
  cancelText: { color: '#7e246c', fontWeight: '700' },
  progressContainer: { padding: 20 },
  progressInfo: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 10 },
  stepTitle: { color: '#7e246c', fontSize: 10, fontWeight: '900', letterSpacing: 1 },
  stepFraction: { color: '#64748b', fontSize: 10, fontWeight: '600' },
  progressBar: { flexDirection: 'row', gap: 6 },
  progressDot: { flex: 1, height: 4, borderRadius: 2, backgroundColor: '#2d3748' },
  progressDotActive: { backgroundColor: '#7e246c' },
  main: { flex: 1, padding: 20 },
  stepView: { gap: 8 },
  label: { color: '#64748b', fontSize: 11, fontWeight: '800', textTransform: 'uppercase', marginBottom: 4 },
  inputBox: { height: 56, borderRadius: 16, backgroundColor: '#1c2333', flexDirection: 'row', alignItems: 'center', paddingHorizontal: 16 },
  iconIn: { fontFamily: 'Material Symbols Outlined', fontSize: 20, color: '#7e246c', marginRight: 12 },
  input: { flex: 1, color: 'white', fontSize: 15, fontWeight: '600' },
  currency: { color: '#64748b', fontSize: 20, fontWeight: '800', marginRight: 12 },
  priceInput: { flex: 1, color: 'white', fontSize: 32, fontWeight: '900' },
  helper: { color: '#64748b', fontSize: 12, marginTop: 12, textAlign: 'center' },
  chipRow: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  dayChip: { paddingHorizontal: 16, paddingVertical: 8, borderRadius: 20, backgroundColor: '#1c2333', borderWidth: 1, borderColor: '#2d3748' },
  activeDayChip: { paddingHorizontal: 16, paddingVertical: 8, borderRadius: 20, backgroundColor: '#7e246c' },
  dayText: { color: '#64748b', fontSize: 12, fontWeight: '700' },
  activeDayText: { color: 'white', fontSize: 12, fontWeight: '700' },
  footer: { padding: 20, paddingBottom: 40 },
  nextBtn: { height: 56, backgroundColor: '#7e246c', borderRadius: 16, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 8 },
  nextText: { color: 'white', fontSize: 18, fontWeight: '700' },
  iconNext: { fontFamily: 'Material Symbols Outlined', fontSize: 22, color: 'white' }
});

export default CreateOfferingScreen;