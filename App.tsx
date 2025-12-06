import React, { useState, useEffect } from 'react';
import { View, Text, TextInput, TouchableOpacity, Alert, ActivityIndicator } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { auth } from './firebase';
import { createUserWithEmailAndPassword, signInWithEmailAndPassword, onAuthStateChanged, User } from 'firebase/auth';
import Home from './Home';
import './global.css';

export default function App() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isRegister, setIsRegister] = useState(false);
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
      setLoading(false);
    });
    return unsubscribe;
  }, []);

  const handleAuth = async () => {
    if (!email || !password) {
      Alert.alert('Error', 'Please enter email and password');
      return;
    }
    try {
      if (isRegister) {
        await createUserWithEmailAndPassword(auth, email, password);
        Alert.alert('Success', 'Account created!');
      } else {
        await signInWithEmailAndPassword(auth, email, password);
        // No need to alert, state change will trigger re-render
      }
    } catch (error: any) {
      Alert.alert('Error', error.message);
    }
  };

  if (loading) {
    return (
      <View className="flex-1 bg-gray-900 items-center justify-center">
        <ActivityIndicator size="large" color="#4f46e5" />
      </View>
    );
  }

  if (user) {
    return <Home email={user.email} />;
  }

  return (
    <View className="flex-1 bg-gray-900 items-center justify-center p-5">
      <StatusBar style="auto" />
      <Text className="text-3xl text-white mb-5 font-inter">
        {isRegister ? 'Register' : 'Login'}
      </Text>
      <TextInput
        placeholder="Email"
        placeholderTextColor="#aaa"
        className="w-full h-12 bg-gray-800 rounded-md px-4 mb-4 text-white placeholder-gray-400"
        autoCapitalize="none"
        keyboardType="email-address"
        value={email}
        onChangeText={setEmail}
      />
      <TextInput
        placeholder="Password"
        placeholderTextColor="#aaa"
        className="w-full h-12 bg-gray-800 rounded-md px-4 mb-4 text-white placeholder-gray-400"
        secureTextEntry
        value={password}
        onChangeText={setPassword}
      />
      <TouchableOpacity className="w-full h-12 bg-indigo-600 rounded-md flex items-center justify-center mb-2 shadow" onPress={handleAuth}>
        <Text className="text-white text-lg font-inter">{isRegister ? 'Register' : 'Login'}</Text>
      </TouchableOpacity>
      <TouchableOpacity onPress={() => setIsRegister(!isRegister)}>
        <Text className="text-gray-400 mt-2 font-inter">
          {isRegister ? 'Already have an account? Login' : "Don't have an account? Register"}
        </Text>
      </TouchableOpacity>
    </View>
  );
}

