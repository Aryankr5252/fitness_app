import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Image,
  StatusBar,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import Header from '../components/Header';

export default function HomeScreen() {
  const weekDays = [
    { day: 'Sun', date: '22' },
    { day: 'Mon', date: '23' },
    { day: 'Tue', date: '24' },
    { day: 'Wed', date: '25', active: true },
    { day: 'Thu', date: '26' },
    { day: 'Fri', date: '27' },
    { day: 'Sat', date: '28' },
  ];

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" />
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Header */}
        <Header />

        {/* Daily Challenge Card */}
        <View style={styles.challengeCard}>
          <View style={styles.challengeContent}>
            <Text style={styles.challengeTitle}>Daily{'\n'}challenge</Text>
            <Text style={styles.challengeSubtitle}>
              Do your plan before 09:00 AM
            </Text>
            <View style={styles.participants}>
              <View style={styles.avatarGroup}>
                <Image
                  source={{ uri: 'https://i.pravatar.cc/40?img=1' }}
                  style={styles.participantAvatar}
                />
                <Image
                  source={{ uri: 'https://i.pravatar.cc/40?img=2' }}
                  style={[styles.participantAvatar, styles.avatarOverlap]}
                />
                <Image
                  source={{ uri: 'https://i.pravatar.cc/40?img=3' }}
                  style={[styles.participantAvatar, styles.avatarOverlap]}
                />
              </View>
              <View style={styles.moreCount}>
                <Text style={styles.moreCountText}>+4</Text>
              </View>
            </View>
          </View>
          <View style={styles.decorativeShapes}>
            <View style={[styles.shape, styles.orangeShape]} />
            <View style={[styles.shape, styles.grayShape]} />
            <View style={[styles.shape, styles.darkShape]} />
            <View style={[styles.shape, styles.yellowShape]} />
          </View>
        </View>

        {/* Week Days Selector */}
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          style={styles.weekContainer}
        >
          {weekDays.map((item, index) => (
            <TouchableOpacity
              key={index}
              style={[styles.dayButton, item.active && styles.activeDayButton]}
            >
              <Text
                style={[styles.dayText, item.active && styles.activeDayText]}
              >
                {item.day}
              </Text>
              <Text
                style={[styles.dateText, item.active && styles.activeDateText]}
              >
                {item.date}
              </Text>
            </TouchableOpacity>
          ))}
        </ScrollView>

        {/* Your Plan Section */}
        <Text style={styles.sectionTitle}>Your plan</Text>

        <View style={styles.planGrid}>
          {/* Yoga Group Card */}
          <View style={styles.yogaCard}>
            <Text style={styles.intensityBadge}>Medium</Text>
            <Text style={styles.planTitle}>Yoga Group</Text>
            <Text style={styles.planDate}>25 Nov.</Text>
            <Text style={styles.planTime}>14:00-15:00</Text>
            <Text style={styles.planRoom}>A5 room</Text>
            <View style={styles.trainerSection}>
              <Image
                source={{ uri: 'https://i.pravatar.cc/50?img=5' }}
                style={styles.trainerAvatar}
              />
              <View>
                <Text style={styles.trainerLabel}>Trainer</Text>
                <Text style={styles.trainerName}>Tiffany Way</Text>
              </View>
            </View>
          </View>

          {/* Right Column */}
          <View style={styles.rightColumn}>
            {/* Balance Card */}
            <View style={styles.balanceCard}>
              <Text style={styles.lightBadge}>Light</Text>
              <Text style={styles.balanceTitle}>Balance</Text>
              <Text style={styles.balanceDate}>28 Nov.</Text>
              <Text style={styles.balanceTime}>18:00-19:30</Text>
              <Text style={styles.balanceRoom}>A2 room</Text>
              <View style={styles.balanceShapes}>
                <View style={styles.balanceShape1} />
                <View style={styles.balanceShape2} />
              </View>
            </View>

            {/* Social Card */}
            <View style={styles.socialCard}>
              <TouchableOpacity style={styles.socialButton}>
                <Ionicons name="logo-instagram" size={24} color="#fff" />
              </TouchableOpacity>
              <TouchableOpacity style={styles.socialButton}>
                <Ionicons name="logo-youtube" size={24} color="#fff" />
              </TouchableOpacity>
              <TouchableOpacity style={styles.socialButton}>
                <Ionicons name="logo-twitter" size={24} color="#fff" />
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  
  challengeCard: {
    backgroundColor: '#b8a5e8',
    marginHorizontal: 20,
    marginTop: 10,
    borderRadius: 20,
    padding: 20,
    flexDirection: 'row',
    justifyContent: 'space-between',
    overflow: 'hidden',
    position: 'relative',
  },
  challengeContent: {
    flex: 1,
    zIndex: 1,
  },
  challengeTitle: {
    fontSize: 32,
    fontWeight: '700',
    color: '#000',
    marginBottom: 5,
  },
  challengeSubtitle: {
    fontSize: 14,
    color: '#333',
    marginBottom: 15,
  },
  participants: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  avatarGroup: {
    flexDirection: 'row',
  },
  participantAvatar: {
    width: 35,
    height: 35,
    borderRadius: 17.5,
    borderWidth: 2,
    borderColor: '#b8a5e8',
  },
  avatarOverlap: {
    marginLeft: -12,
  },
  moreCount: {
    width: 35,
    height: 35,
    borderRadius: 17.5,
    backgroundColor: 'rgba(0,0,0,0.3)',
    justifyContent: 'center',
    alignItems: 'center',
    marginLeft: -12,
  },
  moreCountText: {
    color: '#fff',
    fontSize: 12,
    fontWeight: '600',
  },
  decorativeShapes: {
    position: 'absolute',
    right: -20,
    top: '50%',
    transform: [{ translateY: -60 }],
  },
  shape: {
    width: 60,
    height: 60,
    borderRadius: 30,
    position: 'absolute',
  },
  orangeShape: {
    backgroundColor: '#ff9d5c',
    top: -40,
    right: 20,
  },
  grayShape: {
    backgroundColor: '#6b7b8a',
    top: 0,
    right: 50,
  },
  darkShape: {
    backgroundColor: '#4a5562',
    top: 25,
    right: 0,
  },
  yellowShape: {
    backgroundColor: '#ffd93d',
    top: 60,
    right: 40,
    width: 40,
    height: 40,
    borderRadius: 20,
  },
  weekContainer: {
    paddingHorizontal: 20,
    marginTop: 20,
    marginBottom: 20,
  },
  dayButton: {
    width: 60,
    height: 70,
    borderRadius: 35,
    backgroundColor: '#fff',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 10,
    borderWidth: 1,
    borderColor: '#e0e0e0',
  },
  activeDayButton: {
    backgroundColor: '#000',
    borderColor: '#000',
  },
  dayText: {
    fontSize: 12,
    color: '#666',
    marginBottom: 5,
  },
  activeDayText: {
    color: '#fff',
  },
  dateText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#000',
  },
  activeDateText: {
    color: '#fff',
  },
  sectionTitle: {
    fontSize: 24,
    fontWeight: '700',
    color: '#000',
    paddingHorizontal: 20,
    marginBottom: 15,
  },
  planGrid: {
    flexDirection: 'row',
    paddingHorizontal: 20,
    gap: 15,
    paddingBottom: 30,
  },
  yogaCard: {
    flex: 1,
    backgroundColor: '#ffb86f',
    borderRadius: 20,
    padding: 20,
  },
  intensityBadge: {
    fontSize: 12,
    color: '#8b5a00',
    marginBottom: 10,
    fontWeight: '500',
  },
  planTitle: {
    fontSize: 24,
    fontWeight: '700',
    color: '#000',
    marginBottom: 10,
  },
  planDate: {
    fontSize: 14,
    color: '#333',
    marginBottom: 2,
  },
  planTime: {
    fontSize: 14,
    color: '#333',
    marginBottom: 2,
  },
  planRoom: {
    fontSize: 14,
    color: '#333',
    marginBottom: 15,
  },
  trainerSection: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    marginTop: 10,
  },
  trainerAvatar: {
    width: 40,
    height: 40,
    borderRadius: 20,
  },
  trainerLabel: {
    fontSize: 12,
    color: '#8b5a00',
  },
  trainerName: {
    fontSize: 14,
    fontWeight: '600',
    color: '#000',
  },
  rightColumn: {
    flex: 1,
    gap: 15,
  },
  balanceCard: {
    backgroundColor: '#a8d5ff',
    borderRadius: 20,
    padding: 20,
    position: 'relative',
    overflow: 'hidden',
    flex: 1,
  },
  lightBadge: {
    fontSize: 12,
    color: '#2563ab',
    marginBottom: 10,
    fontWeight: '500',
  },
  balanceTitle: {
    fontSize: 24,
    fontWeight: '700',
    color: '#000',
    marginBottom: 10,
  },
  balanceDate: {
    fontSize: 14,
    color: '#333',
    marginBottom: 2,
  },
  balanceTime: {
    fontSize: 14,
    color: '#333',
    marginBottom: 2,
  },
  balanceRoom: {
    fontSize: 14,
    color: '#333',
  },
  balanceShapes: {
    position: 'absolute',
    bottom: 10,
    right: 10,
  },
  balanceShape1: {
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: '#f5e6d3',
    position: 'absolute',
    bottom: 0,
    right: 0,
  },
  balanceShape2: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#a8d1c9',
    position: 'absolute',
    bottom: 20,
    right: 20,
  },
  socialCard: {
    backgroundColor: '#e69adb',
    borderRadius: 20,
    padding: 20,
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
    height: 80,
  },
  socialButton: {
    width: 45,
    height: 45,
    borderRadius: 22.5,
    backgroundColor: 'rgba(255, 255, 255, 0.3)',
    justifyContent: 'center',
    alignItems: 'center',
  },
});