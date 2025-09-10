import { useRouter } from 'expo-router';
import React from 'react';
import {
  Image,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View
} from 'react-native';

import logo from '../assets/images/logo-1.png';

const Login = () => {
  const router = useRouter();

  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView contentContainerStyle={styles.scrollContainer} keyboardShouldPersistTaps="handled">

        {/* Logo and Title */}
        <View style={styles.header}>
          <Image source={logo} style={styles.logo} />
          <Text style={styles.title}>ByaheBuddy</Text>
        </View>

        {/* Input Fields */}
        <View style={styles.form}>
          <TextInput
            placeholder="Email"
            placeholderTextColor="#888"
            style={styles.input}
            keyboardType="email-address"
            autoCapitalize="none"
          />
          <TextInput
            placeholder="Password"
            placeholderTextColor="#888"
            style={styles.input}
            secureTextEntry
            autoCapitalize="none"
          />
        </View>

        {/* Buttons */}
        <View style={styles.actions}>
          <TouchableOpacity
            style={styles.loginButton}
            onPress={() => router.push('dashboard')}
          >
            <Text style={styles.loginText}>Login</Text>
          </TouchableOpacity>

          <Text style={styles.signupText}>
            No account?{' '}
            <Text
              style={styles.signupLink}
              onPress={() => router.push('signup')}
            >
              Sign up
            </Text>
          </Text>
        </View>

      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#fff',
  },
  scrollContainer: {
    flexGrow: 1,
    paddingHorizontal: 20,
    justifyContent: 'center',
  },
  header: {
    alignItems: 'center',
    marginBottom: 30,
  },
  logo: {
    width: 150,
    height: 150,
    marginBottom: 10,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
  },
  form: {
    marginBottom: 20,
  },
  input: {
    height: 50,
    backgroundColor: '#ddd',
    borderRadius: 8,
    paddingHorizontal: 15,
    marginBottom: 15,
    fontSize: 16,
    color: '#000',
  },
  actions: {
    alignItems: 'center',
  },
  loginButton: {
    backgroundColor: '#3498db',
    paddingVertical: 15,
    width: '100%',
    borderRadius: 8,
    marginBottom: 15,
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

export default Login;
