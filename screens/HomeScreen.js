import React, { useState, useCallback, useEffect } from "react";
import { useFocusEffect } from "@react-navigation/native";
import { FlatList, StyleSheet, Text, View} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { loadEntries, saveEntries} from "../services/storage";
import CustomButton from "../components/CustomButton";
import EntryCard from "../components/EntryCard";

export default function HomeScreen({ navigation }){
    const [entries, setEntries] = useState([]);
    const insets = useSafeAreaInsets();

    useEffect(() => {
        console.log("VALORES DO INSET: ", JSON.stringify(insets));
    }, [insets])

    useFocusEffect(
        useCallback(() => {
            const fetchEntries = async () => {
                const loadedEntries = await loadEntries();
                setEntries(loadedEntries);
            };
            fetchEntries();
        }, [])
    );

    const handleDelete = async (idToDelete) => {
        const updatedEntries = entries.filter(entry => entry.id !== idToDelete);

        setEntries(updatedEntries);

        await saveEntries(updatedEntries);
    }

    return (
        <View style={styles.container}>
            <FlatList
              data={entries}
              keyExtractor={item => item.id}
              renderItem={({ item }) => (
                <EntryCard entry={item} onDelete={handleDelete} onPress={() => navigation.navigate('EntryDetail', { entry: item})}/>
              )}
              contentContainerStyle={[
                styles.list,
                { paddingTop: insets.top + 20, paddingHorizontal: 20 }
              ]}
               ListEmptyComponent={() => (
                <View style={styles.emptyContainer}>
                  <Text style={styles.infoText}>Nenhuma entrada salva ainda.</Text>
                </View>
              )}
            />
            <View style={[styles.addButton, { bottom: insets.bottom > 0 ? insets.bottom + 10 : 30 }]}>
                <CustomButton title="Adicionar Nova Entrada" onPress={() => navigation.navigate("AddEntry")} />
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
  container: { 
    flex: 1, 
    backgroundColor: '#f8f9fa'
  },
  list: { 
    paddingBottom: 140
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 100
  },
  infoText: { 
    fontSize: 18, 
    color: '#6c757d',
    textAlign: 'center'
  },
  addButton: {
    position: 'absolute',
    bottom: 30,
    alignSelf: 'center',
    width: '85%',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
    elevation: 5,
  },
});