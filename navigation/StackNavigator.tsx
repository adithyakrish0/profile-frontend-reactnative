import React from 'react';
import { createStackNavigator } from '@react-navigation/stack';

import LoginScreen from "../screens/Login";
import SignupScreen from "../screens/Signup";
import ProfileScreen from "../screens/Profile";
import EditProfileScreen from "../screens/EditProfile";


const Stack = createStackNavigator();

export default function StackNavigator() {
    return (
        <Stack.Navigator
            screenOptions={{
                headerShown: false,
            }}
        >
            <Stack.Screen name="Login" component={LoginScreen} />
            <Stack.Screen name="Signup" component={SignupScreen} />
            <Stack.Screen name="Profile" component={ProfileScreen} />
            <Stack.Screen name="EditProfile" component={EditProfileScreen} />

        </Stack.Navigator>
    );
}
