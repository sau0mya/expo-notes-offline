// Utility for AsyncStorage operations (not heavily used here, but for extensibility)
import AsyncStorage from '@react-native-async-storage/async-storage';

export const getUsers = async () => {
  return JSON.parse(await AsyncStorage.getItem('users')) || {};
};

export const saveUsers = async (users) => {
  await AsyncStorage.setItem('users', JSON.stringify(users));
};

export const getNotes = async (username) => {
  return JSON.parse(await AsyncStorage.getItem(`notes_${username}`)) || [];
};

export const saveNotes = async (username, notes) => {
  await AsyncStorage.setItem(`notes_${username}`, JSON.stringify(notes));
};