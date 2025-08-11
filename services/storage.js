import AsyncStorage from "@react-native-async-storage/async-storage";

const ENTRIES_KEY = '@MeuDiario:entries';

export const saveEntries = async (entries) => {
    try {
        const jsonValue = JSON.stringify(entries);
        await AsyncStorage.setItem(ENTRIES_KEY, jsonValue);
    } catch (e) {
        console.error("Erro ao salvar", e);
    }
};

export const loadEntries = async () => {
    try {
        const jsonValue = await AsyncStorage.getItem(ENTRIES_KEY);
        return jsonValue != null ? JSON.parse(jsonValue) : [];
    } catch (e) {
        console.error("Erro ao carregar", e);
        return [];
    }
};