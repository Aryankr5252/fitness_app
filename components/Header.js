import { View, Text, StyleSheet, Image, TouchableOpacity } from 'react-native'
import React from 'react'
import { Ionicons } from '@expo/vector-icons';

const Header = () => {
    return (
        <View style={styles.header}>
            <View style={styles.profileSection}>
                <Image
                    source={{ uri: 'https://i.pravatar.cc/100?img=48' }}
                    style={styles.avatar}
                />
                <View>
                    <Text style={styles.greeting}>Hello, Sandra</Text>
                    <Text style={styles.date}>Today 25 Nov.</Text>
                </View>
            </View>
            <TouchableOpacity>
                <Ionicons name="search" size={24} color="#000" />
            </TouchableOpacity>
        </View>
    )
}

const styles = StyleSheet.create({
    header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 15,
  },
  profileSection: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  avatar: {
    width: 50,
    height: 50,
    borderRadius: 25,
  },
  greeting: {
    fontSize: 18,
    fontWeight: '600',
    color: '#000',
  },
  date: {
    fontSize: 14,
    color: '#666',
    marginTop: 2,
  }
})

export default Header