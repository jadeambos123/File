import { useRouter } from 'expo-router';
import React from 'react';
import { Image, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';

import logo from '../assets/images/logo-1.png';

const Index = () => {
  const router = useRouter();

  return (
    <View style={styles.container}>
      <Image source={logo} style={styles.logo} />


      <Text style={styles.title}>ByaheBuddy</Text>


      <TextInput
        placeholder="Email"
        placeholderTextColor="#888"
        style={styles.input}
        keyboardType="email-address"
      />


      <TextInput
        placeholder="Password"
        placeholderTextColor="#888"
        style={styles.input}
        secureTextEntry
      />


      <TouchableOpacity
        style={styles.loginButton}
        onPress={() => router.push('/')}
      >
        <Text style={styles.loginText}>Login</Text>
      </TouchableOpacity>

 
      <Text style={styles.signupText}>
        No account?{' '}
        <Text
          style={styles.signupLink}
          onPress={() => router.push('/signup')}
        >
          Sign up
        </Text>
      </Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 20,
  },
  logo: {
    width: 150,
    height: 150,
    marginBottom: 20,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    marginBottom: 30,
  },
  input: {
    width: '100%',
    height: 50,
    backgroundColor: '#ddd',
    borderRadius: 8,
    paddingHorizontal: 15,
    marginBottom: 15,
    fontSize: 16,
    color: '#000',
  },
  loginButton: {
    backgroundColor: '#3498db',
    paddingVertical: 15,
    width: '100%',
    borderRadius: 8,
    marginBottom: 20,
    alignItems: 'center',
  },
  loginText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
  },
  signupText: {
    fontSize: 16,
    color: '#555',
  },
  signupLink: {
    color: '#3498db',
    textDecorationLine: 'underline',
  },
});

export default Index;
