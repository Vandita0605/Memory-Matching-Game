import AsyncStorage from '@react-native-async-storage/async-storage';
import { useRouter } from "expo-router";
import React, { useEffect, useState } from "react";
import { ImageBackground, Pressable, ScrollView, StyleSheet, Text, View } from "react-native";

const backgroundImage = require("./BG.jpeg"); 
const webContainerFix = { width: '100vw', height: '100vh' };

const emojis = ["🐶","🦋","🐼","🐵","🐘","🐸","🐰","🐯"];
const shuffled = [...emojis, ...emojis]
  .sort(() => Math.random() - 0.5)
  .map((value, index) => ({ id: index, value, flipped: false, matched: false }));

export default function Game() {
  const [cards, setCards] = useState(shuffled);
  const [selected, setSelected] = useState([]);
  const [seconds, setSeconds] = useState(0);
  const [isGameOver, setIsGameOver] = useState(false);
  const router = useRouter();

  useEffect(() => {
    let interval: NodeJS.Timeout | null = null;
    if (!isGameOver) {
      interval = setInterval(() => {
        setSeconds(prevSeconds => prevSeconds + 1);
      }, 1000);
    } else if (interval) {
      clearInterval(interval);
    }
    return () => {
      if (interval) clearInterval(interval);
    };
  }, [isGameOver]);

  useEffect(() => {
      const allMatched = cards.every(card => card.matched) && cards.length > 0;
      if (allMatched && !isGameOver) {
          setIsGameOver(true);
          saveScore(seconds); 
      }
  }, [cards, isGameOver, seconds]); 
  const saveScore = async (finalTime: number) => {
      const playerName = await AsyncStorage.getItem('playerName') || 'Unknown Player';
      const newScore = {
          name: playerName,
          time: finalTime,
      };

      try {

          const highScores = JSON.parse(await AsyncStorage.getItem('highScores') || '[]');
          highScores.push(newScore);
          highScores.sort((a: any, b: any) => a.time - b.time); 

          const topScores = highScores.slice(0, 3);
          await AsyncStorage.setItem('highScores', JSON.stringify(topScores));
          router.replace("/score"); 
      } catch (e) {
          console.error("Failed to save score:", e);
      }
  };

  const flipCard = (card: typeof shuffled[number]) => {
    if (card.flipped || card.matched || selected.length === 2 || isGameOver) return;

    const updated = cards.map(c =>
      c.id === card.id ? { ...c, flipped: true } : c
    );

    const newSelected = [...selected, card];
    setCards(updated);
    setSelected(newSelected as typeof shuffled);

    if (newSelected.length === 2) {
      setTimeout(() => {
        const [c1, c2] = newSelected;

        if (c1.value === c2.value) {
          setCards(prev =>
            prev.map(c =>
              c.value === c1.value ? { ...c, matched: true } : c
            )
          );
        } else {
          setCards(prev =>
            prev.map(c =>
              c.id === c1.id || c.id === c2.id ? { ...c, flipped: false } : c
            )
          );
        }
        setSelected([]);
      }, 700);
    }
  };

  return (
    <ImageBackground
      source={backgroundImage} 
      style={[styles.bg, webContainerFix]} 
      resizeMode="cover"
    >
      <ScrollView contentContainerStyle={styles.container}>
        <Pressable onPress={() => router.replace("/") } style={styles.backButton}>
          <Text style={styles.backText}>← New Player</Text>
        </Pressable>
        
        <Text style={styles.title}>Find the Pairs!</Text>
        
        {/* Timer Display */}
        <Text style={styles.timerText}>Time: {seconds}s</Text> 

        <View style={styles.grid}>
          {cards.map(card => (
            <Pressable
              key={card.id}
              style={[
                styles.card,
                card.flipped || card.matched ? styles.cardFlipped : null,
              ]}
              onPress={() => flipCard(card)}
              disabled={isGameOver} 
            >
              <Text style={styles.cardText}>
                {card.flipped || card.matched ? card.value : "❓"}
              </Text>
            </Pressable>
          ))}
        </View>
      </ScrollView>
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  bg: {
    flex: 1,
  },
  container: {
    flexGrow: 1, 
    justifyContent: "center",
    alignItems: "center",
    paddingTop: 50,
    paddingBottom: 50, 
  },
  title: {
    fontSize: 28,
    fontWeight: "bold",
    marginBottom: 10,
    color: "white", 
    textShadowColor: '#470239ff',
    textShadowRadius: 8,
  },
  timerText: { 
    fontSize: 24,
    fontWeight: 'bold',
    color: 'white',
    marginBottom: 15,
    textShadowColor: 'black',
    textShadowRadius: 3,
  },
  grid: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "center",
    width: 300, 
  },
  card: {
    width: 65, 
    height: 65,
    margin: 5,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#f5908fff",
    borderRadius: 12,
    borderWidth: 2,
    borderColor: 'white',
  },
  cardText: {
    fontSize: 32,
    color: "white",
    fontWeight: "bold",
  },
  cardFlipped: {
    backgroundColor: "#219ebc",
  },
  backButton: {
    position: "absolute",
    top: 40,
    left: 20,
    backgroundColor: "#bc2181ff",
    paddingVertical: 6,
    paddingHorizontal: 14,
    borderRadius: 8,
    zIndex: 99,
  },
  backText: {
    color: "white",
    fontSize: 18,
    fontWeight: "bold",
  }
});