import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import Login from './screens/Login';
import SignUp from './screens/SignUp';
import NotesList from './screens/NotesList';
import NoteEdit from './screens/NoteEdit';

const Stack = createNativeStackNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName="Login">
        <Stack.Screen name="Login" component={Login} />
        <Stack.Screen name="SignUp" component={SignUp} />
        <Stack.Screen name="NotesList" component={NotesList} />
        <Stack.Screen name="NoteEdit" component={NoteEdit} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}