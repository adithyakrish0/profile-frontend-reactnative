import React, { useState, useEffect } from 'react';
import {
    View,
    Text,
    StyleSheet,
    KeyboardAvoidingView,
    Platform,
    ScrollView,
    Alert,
    ActivityIndicator,
} from 'react-native';
import { StackNavigationProp } from '@react-navigation/stack';
import api from '../api/axios';
import { Button } from '../components/Button';
import { Input } from '../components/Input';
import { Card } from '../components/Card';
import { ProfileStrengthMeter } from '../components/ProfileStrengthMeter';
import { UpdateProfileRequest, User } from '../types/api';

type EditProfileScreenNavigationProp = StackNavigationProp<any, 'EditProfile'>;

interface EditProfileScreenProps {
    navigation: EditProfileScreenNavigationProp;
}

export const EditProfileScreen: React.FC<EditProfileScreenProps> = ({
    navigation,
}) => {
    const [name, setName] = useState('');
    const [bio, setBio] = useState('');
    const [email, setEmail] = useState('');
    const [errors, setErrors] = useState<{ name?: string; bio?: string }>({});
    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);

    useEffect(() => {
        fetchCurrentProfile();
    }, []);

    const fetchCurrentProfile = async () => {
        try {
            setLoading(true);
            const response = await api.get<User>('/profile/me');
            const userData = response.data;

            setName(userData.name || '');
            setBio(userData.bio || '');
            setEmail(userData.email || '');
        } catch (error: any) {
            Alert.alert('Error', error.message || 'Failed to load profile');
            navigation.goBack();
        } finally {
            setLoading(false);
        }
    };

    const validateForm = (): boolean => {
        const newErrors: { name?: string; bio?: string } = {};

        if (!name.trim()) {
            newErrors.name = 'Name is required';
        } else if (name.trim().length < 2) {
            newErrors.name = 'Name must be at least 2 characters';
        }

        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleSave = async () => {
        if (!validateForm()) return;

        setSaving(true);
        try {
            const updateData: UpdateProfileRequest = {
                name: name.trim(),
                bio: bio.trim(),
            };

            await api.put('/profile/me', updateData);

            Alert.alert(
                'Success',
                'Profile updated successfully!',
                [
                    {
                        text: 'OK',
                        onPress: () => navigation.navigate('Profile', { refresh: true }),
                    },
                ]
            );
        } catch (error: any) {
            Alert.alert(
                'Update Failed',
                error.message || 'Failed to update profile. Please try again.'
            );
        } finally {
            setSaving(false);
        }
    };

    if (loading) {
        return (
            <View style={styles.centerContainer}>
                <ActivityIndicator size="large" color="#0284c7" />
                <Text style={styles.loadingText}>Loading...</Text>
            </View>
        );
    }

    return (
        <KeyboardAvoidingView
            style={styles.container}
            behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        >
            <ScrollView
                contentContainerStyle={styles.scrollContent}
                keyboardShouldPersistTaps="handled"
            >
                <View style={styles.header}>
                    <Text style={styles.title}>Edit Profile</Text>
                    <Text style={styles.subtitle}>Update your information</Text>
                </View>

                <Card style={styles.card}>
                    <ProfileStrengthMeter name={name} bio={bio} email={email} />

                    <Input
                        label="Name"
                        placeholder="Enter your name"
                        value={name}
                        onChangeText={(text) => {
                            setName(text);
                            setErrors({ ...errors, name: undefined });
                        }}
                        error={errors.name}
                        autoCapitalize="words"
                    />

                    <Input
                        label="Bio"
                        placeholder="Tell us about yourself"
                        value={bio}
                        onChangeText={(text) => {
                            setBio(text);
                            setErrors({ ...errors, bio: undefined });
                        }}
                        error={errors.bio}
                        multiline
                        numberOfLines={4}
                        style={styles.bioInput}
                    />

                    <Input
                        label="Email"
                        value={email}
                        editable={false}
                        style={styles.disabledInput}
                    />

                    <Button
                        title="Save Changes"
                        onPress={handleSave}
                        loading={saving}
                        disabled={saving}
                        style={styles.saveButton}
                    />

                    <Button
                        title="Cancel"
                        onPress={() => navigation.goBack()}
                        variant="secondary"
                        disabled={saving}
                    />
                </Card>
            </ScrollView>
        </KeyboardAvoidingView>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#f3f4f6',
    },
    scrollContent: {
        flexGrow: 1,
        padding: 20,
    },
    centerContainer: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: '#f3f4f6',
    },
    loadingText: {
        marginTop: 12,
        fontSize: 16,
        color: '#6b7280',
    },
    header: {
        alignItems: 'center',
        marginBottom: 24,
        marginTop: 20,
    },
    title: {
        fontSize: 28,
        fontWeight: 'bold',
        color: '#1f2937',
        marginBottom: 4,
    },
    subtitle: {
        fontSize: 16,
        color: '#6b7280',
    },
    card: {
        marginBottom: 16,
    },
    bioInput: {
        height: 100,
        textAlignVertical: 'top',
    },
    disabledInput: {
        backgroundColor: '#f3f4f6',
        color: '#9ca3af',
    },
    saveButton: {
        marginTop: 8,
        marginBottom: 12,
    },
});
export default EditProfileScreen;
