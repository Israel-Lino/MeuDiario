import React from "react";
import { View, Text, StyleSheet, Image, Dimensions, ScrollView } from 'react-native';
import MapView, { Marker } from "react-native-maps";

export default function EntryDetailScreen ({ route }) {
    const { entry } = route.params;
    const initialRegion = entry.location ? {
        latitude: entry.location.latitude,
        longitude: entry.location.longitude,
        latitudeDelta: 0.01,
        longitudeDelta: 0.01
    } : null;

    return (
        <ScrollView style={styles.container}>
            <Image source={{ uri: entry.imageUri }} style={styles.image} />
            <View style={styles.contentContainer}>
                <Text style={styles.title}>{entry.title}</Text>
                {entry.location && (
                    <View style={styles.locationContainer}>
                        <Text style={styles.locationText}>
                            Locazação: Lat {entry.location.latitude.toFixed(4)}, Lon {entry.location.longitude.toFixed(4)}
                        </Text>
                        <MapView style={styles.map} initialRegion={initialRegion} scrollEnabled={false}>
                            <Marker coordinate={initialRegion} title="Local da Entrada."/>
                        </MapView>
                    </View>
                )}
            </View>
        </ScrollView>
    );
}

const { width } = Dimensions.get('window');

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f8f9fa",
  },
  image: {
    width: width,
    height: width,
    borderBottomLeftRadius: 15,
    borderBottomRightRadius: 15,
  },
  contentContainer: {
    padding: 20,
  },
  title: {
    fontSize: 26,
    fontWeight: "bold",
    marginBottom: 20,
    color: "#212529",
  },
  locationContainer: {
    marginTop: 10,
  },
  locationText: {
    fontSize: 16,
    color: "#495057",
    marginBottom: 10,
  },
  locationCoords: {
    fontWeight: "bold",
    color: "#212529",
  },
  map: {
    width: "100%",
    height: 250,
    borderRadius: 12,
    overflow: "hidden",
    elevation: 3,
  },
});