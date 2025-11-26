import React, { useState, useEffect, useCallback } from 'react';
import {
    View,
    Text,
    StyleSheet,
    ScrollView,
    ActivityIndicator,
    Alert,
    RefreshControl,
} from 'react-native';
import { StackNavigationProp } from '@react-navigation/stack';
import { useFocusEffect, RouteProp } from '@react-navigation/native';
import api, { removeAuthToken } from '../api/axios';
import { Button } from '../components/Button';
import { Card } from '../components/Card';
import { User } from '../types/api';

type ProfileScreenNavigationProp = StackNavigationProp<any, 'Profile'>;
type ProfileScreenRouteProp = RouteProp<{ Profile: { refresh?: boolean } }, 'Profile'>;

interface ProfileScreenProps {
    navigation: ProfileScreenNavigationProp;
    route: ProfileScreenRouteProp;
}

export const ProfileScreen: React.FC<ProfileScreenProps> = ({ navigation, route }) => {
    const [user, setUser] = useState<User | null>(null);
    const [loading, setLoading] = useState(true);
    const [refreshing, setRefreshing] = useState(false);

    const fetchProfile = async (isRefreshing = false) => {
        try {
            if (isRefreshing) setRefreshing(true);
            else setLoading(true);

            const response = await api.get<User>('/profile/me');
            setUser(response.data);
        } catch (error: any) {
            Alert.alert('Error', error.message || 'Failed to load profile');

            // If unauthorized, redirect to login
            if (error.statusCode === 401) {
                handleLogout(); // Don't await - let it happen async
            }
        } finally {
            setLoading(false);
            setRefreshing(false);
        }
    };

    // Fetch profile when screen comes into focus
    useFocusEffect(
        useCallback(() => {
            fetchProfile();
        }, [])
    );

    // Force refresh when returning from EditProfile with refresh param
    useEffect(() => {
        if (route.params?.refresh) {
            fetchProfile();
        }
    }, [route.params?.refresh]);

    const handleLogout = async () => {
        try {
            await removeAuthToken();
            navigation.reset({
                index: 0,
                routes: [{ name: 'Login' }],
            });
        } catch (error) {
            console.error('Error during logout:', error);
        }
    };

    const confirmLogout = () => {
        Alert.alert(
            'Logout',
            'Are you sure you want to logout?',
            [
                { text: 'Cancel', style: 'cancel' },
                { text: 'Logout', onPress: handleLogout, style: 'destructive' },
            ]
        );
    };

    if (loading) {
        return (
            <View style={styles.centerContainer}>
                <ActivityIndicator size="large" color="#0284c7" />
                <Text style={styles.loadingText}>Loading profile...</Text>
            </View>
        );
    }

    if (!user) {
        return (
            <View style={styles.centerContainer}>
                <Text style={styles.errorText}>Unable to load profile</Text>
                <Button title="Retry" onPress={() => fetchProfile()} />
            </View>
        );
    }

    return (
        <ScrollView
            style={styles.container}
            contentContainerStyle={styles.content}
            refreshControl={
                <RefreshControl
                    refreshing={refreshing}
                    onRefresh={() => fetchProfile(true)}
                    colors={['#0284c7']}
                />
            }
        >
            <View style={styles.header}>
                <View style={styles.avatarContainer}>
                    <View style={styles.avatar}>
                        <Text style={styles.avatarText}>
                            {user.name.charAt(0).toUpperCase()}
                        </Text>
                    </View>
                </View>
                <Text style={styles.name}>{user.name}</Text>
                <Text style={styles.email}>{user.email}</Text>
            </View>

            <Card style={styles.infoCard}>
                <View style={styles.infoRow}>
                    <Text style={styles.infoLabel}>Bio</Text>
                    <Text style={styles.infoValue}>
                        {user.bio || 'No bio added yet'}
                    </Text>
                </View>
            </Card>

            <Button
                title="Edit Profile"
                onPress={() => navigation.navigate('EditProfile')}
                style={styles.editButton}
            />

            <Button
                title="Logout"
                onPress={confirmLogout}
                variant="danger"
                style={styles.logoutButton}
            />
        </ScrollView>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#f3f4f6',
    },
    content: {
        padding: 20,
    },
    centerContainer: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        padding: 20,
    },
    loadingText: {
        marginTop: 12,
        fontSize: 16,
        color: '#6b7280',
    },
    errorText: {
        fontSize: 16,
        color: '#ef4444',
        marginBottom: 16,
    },
    header: {
        alignItems: 'center',
        marginBottom: 24,
    },
    avatarContainer: {
        marginBottom: 16,
    },
    avatar: {
        width: 100,
        height: 100,
        borderRadius: 50,
        backgroundColor: '#0284c7',
        justifyContent: 'center',
        alignItems: 'center',
    },
    avatarText: {
        fontSize: 40,
        fontWeight: 'bold',
        color: '#fff',
    },
    name: {
        fontSize: 28,
        fontWeight: 'bold',
        color: '#1f2937',
        marginBottom: 4,
    },
    email: {
        fontSize: 16,
        color: '#6b7280',
    },
    infoCard: {
        marginBottom: 16,
    },
    infoRow: {
        marginBottom: 12,
    },
    infoLabel: {
        fontSize: 14,
        fontWeight: '600',
        color: '#6b7280',
        marginBottom: 4,
    },
    infoValue: {
        fontSize: 16,
        color: '#1f2937',
    },
    editButton: {
        marginBottom: 12,
    },
    logoutButton: {
        marginBottom: 20,
    },
});

export default ProfileScreen;
