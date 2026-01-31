
import React, { useState } from 'react';
import { View, Text, Image, TouchableOpacity, StyleSheet, Dimensions } from 'react-native';

const { width } = Dimensions.get('window');

interface OnboardingScreenProps {
  onSkip: () => void;
  onComplete: () => void;
}

const slides = [
  {
    title: "How AsaanCar Works",
    subtitle: "Your simple guide to reliable daily commuting",
    icon: "map",
    text: "Find Your Route",
    desc: "Browse available pick & drop offerings near your location easily with our smart map.",
    img: "https://lh3.googleusercontent.com/aida-public/AB6AXuDHova5PmIkoKcXcEcKvEk5b25UeU9cY9l1T9AslshgODMaBToM9NLIls7ajq3QzDCp1EF0vkB0vSEF_ro7JQA3TYiy1VHSx4BJMnpXyNMlFGHMTw_L8RtYkHf1udpnP04y0lkXTbWrIJb9LmbBBd6lHBaqDhD-iytUIILoh-gIiLsyjWS5DSuVX72EJPrT2_F5gUf6UF7nTHJNyjTXHOLjSY0wk-nRS99pdtXX__rCb8k-e38yO-Kqp9Ow42MeviDbCQktdPoF7NaL"
  },
  {
    title: "How AsaanCar Works",
    subtitle: "Your simple guide to reliable daily commuting",
    icon: "chat",
    text: "Connect Instantly",
    desc: "Chat or call the provider directly to negotiate and book your seat in seconds.",
    img: "https://lh3.googleusercontent.com/aida-public/AB6AXuDZ7Nh9lmBKwm6lso30VNfAmNyT5_FDrnuD4EWEn-NGwHAypCUQJs2mTHg_3BHkAiKXaTZ3X_1UrvXnUw2K0BUFYU9AQxakPsDGGBo1u0pelKSIBCWhdHI8x66JqAW9owtZMjQLCutumS2FqoIceFVv7ue28KTydWs_6c_AQvbtup6Yuoxe1i8M0EDXjKh_D87GCu9uQJaNsx23yzCLb6lv5bOHc4FD0U8iYViIkBxwF4Id88hq-bW5Qb9MlB6EXsAE2N-2kd14Xlxb"
  }
];

const OnboardingScreen: React.FC<OnboardingScreenProps> = ({ onSkip, onComplete }) => {
  const [activeSlide, setActiveSlide] = useState(0);

  const next = () => {
    if (activeSlide < slides.length - 1) {
      setActiveSlide(activeSlide + 1);
    } else {
      onComplete();
    }
  };

  const slide = slides[activeSlide];

  return (
    <View style={styles.container}>
      <View style={styles.topBar}>
        <TouchableOpacity onPress={onSkip}>
          <Text style={styles.skipText}>Skip</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.content}>
        <View style={styles.textCenter}>
          <Text style={styles.title}>{slide.title}</Text>
          <Text style={styles.subtitle}>{slide.subtitle}</Text>
        </View>

        <View style={styles.card}>
          <View style={styles.imageContainer}>
            <Image source={{ uri: slide.img }} style={styles.image} />
            <View style={styles.iconOverlay}>
              <View style={styles.iconCircle} />
              <Text style={styles.slideIcon}>{slide.icon}</Text>
            </View>
          </View>
          
          <View style={styles.slideDetails}>
             <View style={styles.stepRow}>
               <View style={styles.stepBadge}>
                 <Text style={styles.stepBadgeText}>{activeSlide + 1}</Text>
               </View>
               <Text style={styles.stepTitle}>{slide.text}</Text>
             </View>
             <Text style={styles.desc}>{slide.desc}</Text>
          </View>
        </View>
      </View>

      <View style={styles.footer}>
        <View style={styles.pagination}>
          {slides.map((_, i) => (
            <View key={i} style={[styles.dot, activeSlide === i && styles.activeDot]} />
          ))}
        </View>
        
        <TouchableOpacity style={styles.button} onPress={next}>
          <Text style={styles.buttonText}>{activeSlide === slides.length - 1 ? 'Get Started' : 'Continue'}</Text>
          <Text style={styles.iconForward}>arrow_forward</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#101622' },
  topBar: { paddingHorizontal: 24, paddingTop: 40, alignItems: 'flex-end' },
  skipText: { color: '#94a3b8', fontSize: 14, fontWeight: '600' },
  content: { flex: 1, justifyContent: 'center', paddingHorizontal: 24 },
  textCenter: { alignItems: 'center', marginBottom: 32 },
  title: { color: 'white', fontSize: 28, fontWeight: '800', textAlign: 'center' },
  subtitle: { color: '#94a3b8', fontSize: 14, marginTop: 8, textAlign: 'center' },
  card: { backgroundColor: 'rgba(255,255,255,0.05)', borderRadius: 32, padding: 16, borderWidth: 1, borderColor: 'rgba(255,255,255,0.05)' },
  imageContainer: { height: 300, borderRadius: 24, overflow: 'hidden', backgroundColor: '#1c2333', position: 'relative' },
  image: { width: '100%', height: '100%', opacity: 0.6 },
  iconOverlay: { ...StyleSheet.absoluteFillObject, alignItems: 'center', justifyContent: 'center' },
  iconCircle: { width: 120, height: 120, borderRadius: 60, backgroundColor: 'rgba(126, 36, 108, 0.2)' },
  slideIcon: { position: 'absolute', fontFamily: 'Material Symbols Outlined', fontSize: 60, color: '#7e246c' },
  slideDetails: { marginTop: 24, paddingHorizontal: 8 },
  stepRow: { flexDirection: 'row', alignItems: 'center', marginBottom: 12 },
  stepBadge: { width: 28, height: 28, borderRadius: 14, backgroundColor: '#7e246c', alignItems: 'center', justifyContent: 'center', marginRight: 12 },
  stepBadgeText: { color: 'white', fontSize: 12, fontWeight: '800' },
  stepTitle: { color: 'white', fontSize: 18, fontWeight: '800' },
  desc: { color: '#94a3b8', fontSize: 14, lineHeight: 22, paddingLeft: 40 },
  footer: { padding: 24, paddingBottom: 40, alignItems: 'center' },
  pagination: { flexDirection: 'row', marginBottom: 24, gap: 8 },
  dot: { width: 8, height: 8, borderRadius: 4, backgroundColor: '#2d3748' },
  activeDot: { width: 32, backgroundColor: '#7e246c' },
  button: { width: '100%', height: 56, backgroundColor: '#7e246c', borderRadius: 16, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 10 },
  buttonText: { color: 'white', fontSize: 18, fontWeight: '700' },
  iconForward: { fontFamily: 'Material Symbols Outlined', fontSize: 22, color: 'white' }
});

export default OnboardingScreen;
