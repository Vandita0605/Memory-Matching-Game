export const unstable_settings = {
  headerShown: false,
};

import AsyncStorage from '@react-native-async-storage/async-storage';
import { useRouter } from "expo-router";
import React, { useState } from "react";
import { ImageBackground, Platform, Pressable, StyleSheet, Text, TextInput } from "react-native";

const backgroundImage = require("./BG.jpeg"); 
const webContainerFix = Platform.OS === "web"
  ? { width: "100vw", height: "100vh" }
  : {};

export default function HomeScreen() {
  const router = useRouter();
  const [playerName, setPlayerName] = useState(''); 

  const startGame = async () => { 

      if (playerName.trim()) {
        await AsyncStorage.setItem('playerName', playerName.trim());
        router.push("/game");
      } else {
        alert('Please enter your name to start!');
      }
  };

  return (
    <ImageBackground 
      source={backgroundImage} 
      style={[styles.container, webContainerFix]} 
      resizeMode="cover" 
    >
      <Text style={styles.title}>🎮 Memory Matching Game ✨</Text>

      {/* TextInput for Name Input */}
      <TextInput
          style={styles.nameInput}
          placeholder="Enter your name"
          placeholderTextColor="#470239aa" 
          value={playerName}
          onChangeText={setPlayerName}
          autoCapitalize="words"
      />

      <Pressable style={styles.startButton} onPress={startGame}>
        <Text style={styles.startText}>Start Game</Text>
      </Pressable>
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 20,
  },
  title: {
    fontSize: 32,
    fontWeight: "bold",
    marginBottom: 30,
    color: "white", 
    textShadowColor: '#470239ff',
    textShadowRadius: 8,
    textAlign: "center",
  },
  nameInput: { 
    width: '80%',
    padding: 12,
    marginBottom: 20,
    backgroundColor: 'rgba(255, 255, 255, 0.9)',
    borderRadius: 10,
    fontSize: 18,
    color: '#470239ff',
    textAlign: 'center',
  },
  startButton: {
    backgroundColor: "#bc2181ff",
    paddingVertical: 15,
    paddingHorizontal: 40,
    borderRadius: 12,
    elevation: 4,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
  },
  startText: {
    color: "white",
    fontSize: 20,
    fontWeight: "bold",
  },
});