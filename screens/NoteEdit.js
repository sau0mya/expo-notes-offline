import React, { useState, useEffect } from 'react';
import { View, Text, TextInput, Button, Image, Alert, TouchableOpacity } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { v4 as uuidv4 } from 'uuid';
import * as ImagePicker from 'expo-image-picker';
import * as FileSystem from 'expo-file-system';
import { pickImageFromGallery, captureImageFromCamera, copyImageToAppStorage, deleteImageFromStorage } from '../utils/imageUtils';
import styles from '../styles';

export default function NoteEdit({ route, navigation }) {
  const { username, note } = route.params;
  const [title, setTitle] = useState(note?.title || '');
  const [body, setBody] = useState(note?.body || '');
  const [imageUri, setImageUri] = useState(note?.imageUri || null);

  const handleSave = async () => {
    if (!title.trim()) {
      Alert.alert('Error', 'Title is required.');
      return;
    }
    try {
      const notes = JSON.parse(await AsyncStorage.getItem(`notes_${username}`)) || [];
      const now = new Date().toISOString();
      if (note) {
        // Edit existing
        const index = notes.findIndex(n => n.id === note.id);
        notes[index] = { ...notes[index], title, body, imageUri, updatedAt: now };
      } else {
        // Create new
        const newNote = {
          id: uuidv4(),
          title,
          body,
          imageUri,
          createdAt: now,
          updatedAt: now
        };
        notes.push(newNote);
      }
      await AsyncStorage.setItem(`notes_${username}`, JSON.stringify(notes));
      navigation.goBack();
    } catch (error) {
      Alert.alert('Error', 'Failed to save note.');
    }
  };

  const handlePickImage = async () => {
    const uri = await pickImageFromGallery();
    if (uri) {
      const newUri = await copyImageToAppStorage(uri);
      if (newUri) {
        if (imageUri) await deleteImageFromStorage(imageUri); // Remove old image
        setImageUri(newUri);
      }
    }
  };

  const handleCaptureImage = async () => {
    const uri = await captureImageFromCamera();
    if (uri) {
      const newUri = await copyImageToAppStorage(uri);
      if (newUri) {
        if (imageUri) await deleteImageFromStorage(imageUri);
        setImageUri(newUri);
      }
    }
  };

  const handleRemoveImage = async () => {
    if (imageUri) {
      await deleteImageFromStorage(imageUri);
      setImageUri(null);
    }
  };

  return (
    <View style={styles.container}>
      <TextInput
        style={styles.input}
        placeholder="Title"
        value={title}
        onChangeText={setTitle}
      />
      <TextInput
        style={[styles.input, { height: 100 }]}
        placeholder="Body"
        value={body}
        onChangeText={setBody}
        multiline
      />
      {imageUri && (
        <View>
          <Image source={{ uri: imageUri }} style={styles.image} />
          <TouchableOpacity onPress={handleRemoveImage}>
            <Text style={styles.link}>Remove Image</Text>
          </TouchableOpacity>
        </View>
      )}
      <Button title="Pick from Gallery" onPress={handlePickImage} />
      <Button title="Capture from Camera" onPress={handleCaptureImage} />
      <Button title="Save" onPress={handleSave} />
    </View>
  );
}