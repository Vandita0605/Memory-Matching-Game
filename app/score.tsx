import AsyncStorage from '@react-native-async-storage/async-storage';
import { useRouter } from "expo-router";
import React, { useEffect, useState } from "react";
import { ImageBackground, Pressable, StyleSheet, Text, View } from "react-native";

const backgroundImage = require("./BG.jpeg");
const webContainerFix = { width: '100vw', height: '100vh' };

interface Score {
    name: string;
    time: number;
}

export default function ScoreScreen() {
    const [highScores, setHighScores] = useState<Score[]>([]);
    const [lastScore, setLastScore] = useState<Score | null>(null);
    const router = useRouter();

    useEffect(() => {
        loadScores();
    }, []);

    const loadScores = async () => {
        try {
            const storedScores: Score[] = JSON.parse(await AsyncStorage.getItem('highScores') || '[]');
            const lastPlayerName = await AsyncStorage.getItem('playerName');

            const currentScore = storedScores.find(s => s.name === lastPlayerName);
            if (currentScore) {
                setLastScore(currentScore);
            }
            
            setHighScores(storedScores);

        } catch (e) {
            console.error("Failed to load scores:", e);
        }
    };

    const restartGame = () => {
        router.replace("/");
    };

    return (
        <ImageBackground
            source={backgroundImage}
            style={[styles.container, webContainerFix]}
            resizeMode="cover"
        >
            <View style={styles.contentBox}>
                <Text style={styles.title}>🏆 You Did It! 🏆</Text>

                {lastScore && (
                    <View style={styles.currentScoreContainer}>
                        <Text style={styles.currentScoreText}>
                            Your Time: {lastScore.time}s
                        </Text>
                        <Text style={styles.currentScoreText}>
                            Player: {lastScore.name}
                        </Text>
                    </View>
                )}
                
                <Text style={styles.subtitle}>Top 3 High Scores</Text>
                
                <View style={styles.scoreList}>
                    {highScores.length > 0 ? (
                        highScores.map((score, index) => (
                            <View key={index} style={styles.scoreRow}>
                                <Text style={styles.rankText}>#{index + 1}</Text>
                                <Text style={styles.nameText}>{score.name}</Text>
                                <Text style={styles.timeText}>{score.time}s</Text>
                            </View>
                        ))
                    ) : (
                        <Text style={styles.noScoresText}>No high scores yet!</Text>
                    )}
                </View>

                <Pressable onPress={restartGame} style={styles.restartButton}>
                    <Text style={styles.restartText}>Play Again</Text>
                </Pressable>
            </View>
        </ImageBackground>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
        padding: 20,
    },
    contentBox: {
        width: '90%',
        maxWidth: 400,
        backgroundColor: 'rgba(255, 255, 255, 0.9)',
        borderRadius: 15,
        padding: 25,
        alignItems: 'center',
    },
    title: {
        fontSize: 30,
        fontWeight: "bold",
        marginBottom: 10,
        color: "#470239ff",
    },
    currentScoreContainer: {
        borderBottomWidth: 2,
        borderColor: '#bc2181ff',
        paddingBottom: 15,
        marginBottom: 20,
        width: '100%',
        alignItems: 'center',
    },
    currentScoreText: {
        fontSize: 20,
        fontWeight: '600',
        color: '#bc2181ff',
        textAlign: 'center',
    },
    subtitle: {
        fontSize: 24,
        fontWeight: "bold",
        marginBottom: 15,
        color: "#219ebc",
    },
    scoreList: {
        width: '100%',
        marginBottom: 30,
    },
    scoreRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        paddingVertical: 10,
        paddingHorizontal: 5,
        borderBottomWidth: 1,
        borderBottomColor: '#eee',
    },
    rankText: {
        fontSize: 18,
        fontWeight: 'bold',
        color: '#470239ff',
    },
    nameText: {
        fontSize: 18,
        flex: 1,
        textAlign: 'center',
        color: 'black',
    },
    timeText: {
        fontSize: 18,
        fontWeight: '600',
        color: '#219ebc',
    },
    noScoresText: {
        fontSize: 16,
        textAlign: 'center',
        color: '#888',
    },
    restartButton: {
        backgroundColor: "#bc2181ff",
        paddingVertical: 12,
        paddingHorizontal: 30,
        borderRadius: 10,
    },
    restartText: {
        color: "white",
        fontSize: 18,
        fontWeight: "bold",
    },
});