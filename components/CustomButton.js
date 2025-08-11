import React from "react";
import { Text, StyleSheet, Pressable } from 'react-native';

export default function CustomButton({title, onPress, style}){
    return (
        <Pressable onPress={onPress} style={({ pressed }) => [
            styles.button, pressed && styles.buttonPressed, style,]}>
            <Text style={styles.text}>{title}</Text>
        </Pressable>
    );
}

const styles = StyleSheet.create({
  button: {
    backgroundColor: '#007bff',
    paddingVertical: 14,
    paddingHorizontal: 25,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
    elevation: 3,
    width: '100%'
  },
  buttonPressed: {
    backgroundColor: '#0056b3'
  },
  text: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: 'bold'
  }
});