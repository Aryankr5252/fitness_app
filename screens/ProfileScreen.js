import { View, Text } from 'react-native'
import React from 'react'
import { SafeAreaView } from 'react-native-safe-area-context'
import Header from '../components/Header'

const ProfileScreen = () => {
    return (
        <SafeAreaView>
            <Header />
            <View style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '100%', width: '100%' }}>
                <Text style={{ fontSize: 40, fontWeight: 'semibold', color: '#eb9011ff' }} >ProfileScreen</Text>
            </View>
        </SafeAreaView>
    )
}

export default ProfileScreen