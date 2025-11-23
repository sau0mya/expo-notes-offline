import React, { useState, useEffect } from 'react';
import { View, Text, FlatList, TextInput, Button, Alert, TouchableOpacity } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { v4 as uuidv4 } from 'uuid';
import NoteItem from '../components/NoteItem';
import styles from '../styles';

export default function NotesList({ route, navigation }) {
  const { username } = route.params;
  const [notes, setNotes] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState('updatedAt'); // 'updatedAt' or 'title'
  const [sortOrder, setSortOrder] = useState('desc'); // 'asc' or 'desc'

  useEffect(() => {
    loadNotes();
  }, []);

  const loadNotes = async () => {
    try {
      // Notes are stored per user in AsyncStorage under key `notes_${username}` as an array of note objects
      const storedNotes = JSON.parse(await AsyncStorage.getItem(`notes_${username}`)) || [];
      setNotes(storedNotes);
    } catch (error) {
      Alert.alert('Error', 'Failed to load notes.');
    }
  };

  const filteredAndSortedNotes = () => {
    let filtered = notes.filter(note =>
      note.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      note.body.toLowerCase().includes(searchQuery.toLowerCase())
    );
    filtered.sort((a, b) => {
      if (sortBy === 'updatedAt') {
        return sortOrder === 'desc' ? new Date(b.updatedAt) - new Date(a.updatedAt) : new Date(a.updatedAt) - new Date(b.updatedAt);
      } else {
        return sortOrder === 'asc' ? a.title.localeCompare(b.title) : b.title.localeCompare(a.title);
      }
    });
    return filtered;
  };

  const handleDelete = async (id) => {
    Alert.alert('Confirm', 'Delete this note?', [
      { text: 'Cancel' },
      {
        text: 'Delete',
        onPress: async () => {
          const updatedNotes = notes.filter(note => note.id !== id);
          setNotes(updatedNotes);
          await AsyncStorage.setItem(`notes_${username}`, JSON.stringify(updatedNotes));
        }
      }
    ]);
  };

  const handleLogout = () => {
    navigation.reset({ index: 0, routes: [{ name: 'Login' }] });
  };

  const handleSwitchAccount = () => {
    navigation.reset({ index: 0, routes: [{ name: 'Login' }] });
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Notes for {username}</Text>
        <TouchableOpacity onPress={handleLogout}>
          <Text style={styles.link}>Logout</Text>
        </TouchableOpacity>
        <TouchableOpacity onPress={handleSwitchAccount}>
          <Text style={styles.link}>Switch Account</Text>
        </TouchableOpacity>
      </View>
      <TextInput
        style={styles.input}
        placeholder="Search notes..."
        value={searchQuery}
        onChangeText={setSearchQuery}
      />
      <View style={styles.sortContainer}>
        <Button title="Sort by Updated" onPress={() => { setSortBy('updatedAt'); setSortOrder(sortOrder === 'desc' ? 'asc' : 'desc'); }} />
        <Button title="Sort by Title" onPress={() => { setSortBy('title'); setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc'); }} />
      </View>
      <FlatList
        data={filteredAndSortedNotes()}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <NoteItem
            note={item}
            onEdit={() => navigation.navigate('NoteEdit', { username, note: item })}
            onDelete={() => handleDelete(item.id)}
          />
        )}
      />
      <Button title="Add Note" onPress={() => navigation.navigate('NoteEdit', { username, note: null })} />
    </View>
  );
}