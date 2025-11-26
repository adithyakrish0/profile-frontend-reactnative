import 'react-native-reanimated';
import React from 'react';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { NavigationContainer } from '@react-navigation/native';

import StackNavigator from './navigation/StackNavigator';
import 'react-native-gesture-handler';

export default function App() {
    return (
        <SafeAreaProvider>
            <NavigationContainer>
                <StackNavigator />
            </NavigationContainer>
            <StatusBar style="auto" />
        </SafeAreaProvider>
    );
}
