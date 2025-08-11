import React, { useState, useEffect } from "react";
import { StyleSheet, Text, View, TextInput, Image, Alert } from "react-native";
import * as imagePicker from 'expo-image-picker';
import * as Location from 'expo-location';
import CustomButton from "../components/CustomButton";
import { saveEntries, loadEntries } from "../services/storage";

export default function AddEntryScreen({ navigation }){
    const [title, setTitle] = useState('');
    const [imageUri, setImageUri] = useState(null);
    const [location, setLocation] = useState(null);
    const [hasPermission, setHasPermission] = useState(null);

    useEffect (() => {
        (async () => {
            //console.log("RODANDO O USE EFFECT PARA PEDIR PERMISSÕES")
            const cameraStatus = await imagePicker.requestCameraPermissionsAsync();
            const locationStatus = await Location.requestForegroundPermissionsAsync();

            if (cameraStatus.status !== 'granted' || locationStatus.status !== 'granted') {
                Alert.alert("Permissão negada", "Precisamos de acesso à câmera e localização para continuar.");
                setHasPermission(false);
            } else {
                setHasPermission(true);
            }
        })();
    }, []);

    //console.log("VALOR ATUAL DO hasPermission: ", hasPermission);

    const takePicure = async () => {
        //console.log("Botão 'Tirar Foto' clicado. Valor de hasPermission: ", hasPermission);
        if (hasPermission) {
            try{
                //console.log("Permissão concedida. Tentando abrir câmera...");

                let camera = await imagePicker.launchCameraAsync({
                    allowEditing: true,
                    aspect: [4, 3],
                    quality: 0.5
                });

                if(!camera.canceled) {
                    //console.log ("Foto tirada com sucesso: ", camera.assets[0].uri);
                    setImageUri(camera.assets[0].uri);

                    let loc = await Location.getCurrentPositionAsync({});
                    setLocation(loc.coords);
                } else {
                    console.log("Usuário cancelou a câmera.");
                }
            } catch (error) {
                console.error("ERROR AO TENTAR USAR A CÂMERA: ", error);
                Alert.alert("Erro de Câmera", "Não foi possível iniciar a câmera. Verifique as permissões do app.");
            }
        } else {
            Alert.alert("Sem Permissão", "O acesso à câmera não foi permitido.");
        }
    };

    const handleSave = async () => {
        if (!title || !imageUri) {
            Alert.alert("Campos incompletos", "Por favor, adicione um título e uma foto.");
            return;
        }

        const newEntry = {
            id: Date.now().toString(),
            title,
            imageUri,
            location
        };

        const existingEntries = await loadEntries();
        const updatedEntries = [newEntry, ...existingEntries];
        await saveEntries(updatedEntries);

        navigation.goBack();
    }

    if (hasPermission === null){
        return <View />;
    }

    if (hasPermission === false){
        return <Text>Sem acesso à câmera ou localização</Text>
    }

    return (
        <View style={styles.container}>
            <TextInput style={styles.input} placeholder="Título da Entrada" value={title} onChangeText={setTitle}/>
            <View style={styles.imagePicker}>
                {imageUri ? (
                    <Image source={{ uri: imageUri }} style={styles.image} />
                ): (
                    <Text>Nenhuma foto tirada.</Text>
                )}
            </View>

            <CustomButton title="Tirar Foto" onPress={takePicure} />

            {location && (
                <Text style={styles.locationText}> Localização: Lat {location.latitude.toFixed(2)}, Lon {location.longitude.toFixed(2)}</Text>
            )}

            <CustomButton title="Salver Entrada" onPress={handleSave} style={{ marginTop: 20}} />
        </View>
    );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: '#f8f9fa'
  },
  input: {
    width: '100%',
    borderWidth: 1,
    borderColor: '#ced4da',
    borderRadius: 8,
    padding: 12,
    fontSize: 16,
    marginBottom: 20,
    backgroundColor: '#fff'
  },
  imagePicker: {
    width: '100%',
    height: 220,
    backgroundColor: '#e9ecef',
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 20,
    overflow: 'hidden'
  },
  image: {
    width: '100%',
    height: '100%',
  },
  locationText: {
    marginTop: 15,
    color: '#495057',
    textAlign: 'center'
  }
});