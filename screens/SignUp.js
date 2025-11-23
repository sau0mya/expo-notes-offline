import React, { useState } from 'react';
import { View, Text, TextInput, Button, Alert } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import styles from '../styles';

export default function SignUp({ navigation }) {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');

  const handleSignUp = async () => {
    if (!username || !password) {
      Alert.alert('Error', 'Please enter username and password.');
      return;
    }
    try {
      // Data is stored in AsyncStorage under key 'users' as an object {username: {password: string}}
      const users = JSON.parse(await AsyncStorage.getItem('users')) || {};
      if (users[username]) {
        Alert.alert('Error', 'Username already exists.');
        return;
      }
      users[username] = { password };
      await AsyncStorage.setItem('users', JSON.stringify(users));
      Alert.alert('Success', 'Account created. Please login.');
      navigation.goBack();
    } catch (error) {
      Alert.alert('Error', 'Failed to create account.');
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Sign Up</Text>
      <TextInput
        style={styles.input}
        placeholder="Username"
        value={username}
        onChangeText={setUsername}
      />
      <TextInput
        style={styles.input}
        placeholder="Password or PIN"
        value={password}
        onChangeText={setPassword}
        secureTextEntry
      />
      <Button title="Sign Up" onPress={handleSignUp} />
    </View>
  );
}