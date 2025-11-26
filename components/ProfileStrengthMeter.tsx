import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, Animated } from 'react-native';

interface ProfileStrengthMeterProps {
    name: string;
    bio: string;
    email: string;
}

export const ProfileStrengthMeter: React.FC<ProfileStrengthMeterProps> = ({
    name,
    bio,
    email,
}) => {
    const [score, setScore] = useState(0);
    const [animatedWidth] = useState(new Animated.Value(0));

    useEffect(() => {
        const calculatedScore = calculateScore(name, bio, email);
        setScore(calculatedScore);

        // Animate the progress bar
        Animated.timing(animatedWidth, {
            toValue: calculatedScore,
            duration: 500,
            useNativeDriver: false,
        }).start();
    }, [name, bio, email]);

    const calculateScore = (name: string, bio: string, email: string): number => {
        let totalScore = 0;

        // Name score: 30 points max (10 points per 3 characters)
        const nameLength = name.trim().length;
        const nameScore = Math.min(30, Math.floor(nameLength / 3) * 10);
        totalScore += nameScore;

        // Bio score: 40 points max (10 points per 20 characters)
        const bioLength = bio.trim().length;
        const bioScore = Math.min(40, Math.floor(bioLength / 20) * 10);
        totalScore += bioScore;

        // Email score: 30 points (always present if logged in)
        if (email && email.trim().length > 0) {
            totalScore += 30;
        }

        return totalScore;
    };

    const getScoreColor = (score: number): string => {
        if (score < 50) return '#ef4444'; // Red
        if (score < 80) return '#f59e0b'; // Yellow
        return '#10b981'; // Green
    };

    const getScoreLabel = (score: number): string => {
        if (score < 50) return 'Weak';
        if (score < 80) return 'Good';
        return 'Strong';
    };

    const scoreColor = getScoreColor(score);
    const scoreLabel = getScoreLabel(score);

    const animatedStyle = {
        width: animatedWidth.interpolate({
            inputRange: [0, 100],
            outputRange: ['0%', '100%'],
        }),
        backgroundColor: scoreColor,
    };

    return (
        <View style={styles.container}>
            <View style={styles.header}>
                <Text style={styles.title}>Profile Strength</Text>
                <Text style={[styles.scoreText, { color: scoreColor }]}>
                    {score}/100 - {scoreLabel}
                </Text>
            </View>
            <View style={styles.progressBarContainer}>
                <Animated.View style={[styles.progressBar, animatedStyle]} />
            </View>
            <View style={styles.hints}>
                <Text style={styles.hintText}>
                    💡 Tips: {name.length < 9 && 'Add a longer name. '}
                    {bio.length < 60 && 'Write a detailed bio. '}
                    {score >= 80 && 'Your profile looks great!'}
                </Text>
            </View>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        marginVertical: 16,
    },
    header: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 8,
    },
    title: {
        fontSize: 16,
        fontWeight: '600',
        color: '#374151',
    },
    scoreText: {
        fontSize: 14,
        fontWeight: '700',
    },
    progressBarContainer: {
        height: 12,
        backgroundColor: '#e5e7eb',
        borderRadius: 6,
        overflow: 'hidden',
    },
    progressBar: {
        height: '100%',
        borderRadius: 6,
    },
    hints: {
        marginTop: 8,
    },
    hintText: {
        fontSize: 12,
        color: '#6b7280',
        fontStyle: 'italic',
    },
});
