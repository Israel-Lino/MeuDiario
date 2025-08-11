import React from "react";
import { View, Text, Image, StyleSheet, TouchableOpacity, Dimensions} from 'react-native';
import { PanGestureHandler } from "react-native-gesture-handler";
import Animated, {
    useAnimatedGestureHandler,
    useSharedValue,
    useAnimatedStyle,
    withTiming,
    runOnJS
} from "react-native-reanimated";
import { Ionicons } from '@expo/vector-icons';

const { width: SCREEN_WIDTH } = Dimensions.get('window');
const SWIPE_THRESHOLD = -SCREEN_WIDTH * 0.2;

export default function EntryCard ({ entry, onDelete, onPress }) {
    const translateX = useSharedValue(0);
    const gestureHandler = useAnimatedGestureHandler({
        onActive: (event) => {
            translateX.value = event.translationX;
        },
        onEnd: () => {
            if(translateX.value < SWIPE_THRESHOLD) {
                translateX.value = withTiming(-SCREEN_WIDTH);
                runOnJS(onDelete)(entry.id);
            } else {
                translateX.value = withTiming(0);
            }
        }
    });

    const animatedStyle = useAnimatedStyle(() => ({
        transform: [{ translateX: translateX.value }]
    }));

    return (
        <View style={styles.container}>
            <View style={styles.deleteAction}>
                <Ionicons name="trash" size={30} color="white" />
            </View>

            <PanGestureHandler onGestureEvent={gestureHandler} activeOffsetX={[-10, 10]}>
                <Animated.View style={[styles.cardContainer, animatedStyle]}>
                    <TouchableOpacity onPress={onPress} activeOpacity={0.7} style={styles.touchable}>
                        <Image source={{ uri: entry.imageUri }} style={styles.image}/>
                        <View style={styles.infoContainer}>
                            <Text style={styles.title}>{entry.title}</Text>
                        </View>
                    </TouchableOpacity>
                </Animated.View>
            </PanGestureHandler>
        </View>
    )
}

const styles = StyleSheet.create({
  container: {
    marginBottom: 15,
    alignItems: 'center',
    justifyContent: 'center'
  },
  deleteAction: {
    backgroundColor: '#dc3545',
    justifyContent: 'center',
    alignItems: 'center',
    width: '90%',
    height: 100,
    position: 'absolute',
    borderRadius: 10
  },
  cardContainer: {
    width: '90%',
    backgroundColor: '#fff',
    borderRadius: 10,
    elevation: 4,
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 4,
    shadowOffset: { width: 0, height: 2 }
  },
  touchable: {
    flexDirection: 'row',
    height: 100
  },
  image: {
    width: 100,
    height: '100%',
    borderTopLeftRadius: 10,
    borderBottomLeftRadius: 10,
  },
  infoContainer: {
    flex: 1,
    padding: 12,
    justifyContent: 'center',
  },
  title: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#212529'
  }
});