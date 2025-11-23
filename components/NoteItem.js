import React from 'react';
import { View, Text, Image, TouchableOpacity } from 'react-native';
import styles from '../styles';

export default function NoteItem({ note, onEdit, onDelete }) {
  const preview = note.body.length > 80 ? note.body.substring(0, 80) + '...' : note.body;
  const timestamp = new Date(note.updatedAt).toLocaleString();

  return (
    <TouchableOpacity style={styles.noteItem} onPress={onEdit}>
      <View style={styles.noteContent}>
        <Text style={styles.noteTitle}>{note.title}</Text>
        <Text>{preview}</Text>
        <Text style={styles.timestamp}>{timestamp}</Text>
        {note.imageUri && <Image source={{ uri: note.imageUri }} style={styles.thumbnail} />}
      </View>
      <TouchableOpacity onPress={onDelete}>
        <Text style={styles.deleteButton}>Delete</Text>
      </TouchableOpacity>
    </TouchableOpacity>
  );
}