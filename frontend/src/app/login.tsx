import React, { useState } from "react";

import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  Alert,
} from "react-native";

import { router } from "expo-router";

export default function LoginScreen() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = () => {
    if (!email || !password) {
      Alert.alert("Error", "Please enter email and password");
      return;
    }

    router.replace("/home" as any);
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <View style={styles.logoContainer}>
        <Text style={styles.logo}>🐟 𝙈𝙄𝙈𝙄𝙎𝘼𝙇 𝙁𝙄𝙎𝙃 𝙈𝘼𝙍𝙆𝙀𝙏 🐟</Text>
        <Text style={styles.subtitle}>Your Shopping Destination</Text>
      </View>

      <View style={styles.card}>
        <Text style={styles.title}>Welcome Back!</Text>

        <Text style={styles.label}>Email Address</Text>

        <TextInput
          style={styles.input}
          placeholder="Enter your email"
          value={email}
          onChangeText={setEmail}
          autoCapitalize="none"
        />

        <Text style={styles.label}>Password</Text>

        <TextInput
          style={styles.input}
          placeholder="Enter your password"
          value={password}
          onChangeText={setPassword}
          secureTextEntry
        />

        <TouchableOpacity style={styles.loginButton} onPress={handleLogin}>
          <Text style={styles.loginButtonText}>Login</Text>
        </TouchableOpacity>

        <TouchableOpacity>
          <Text style={styles.forgot}>Forgot Password?</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.registerContainer}>
        <Text>Don't have an account?</Text>

        <TouchableOpacity onPress={() => router.push("/register" as any)}>
          <Text style={styles.registerText}>Create Account</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    justifyContent: "center",
    backgroundColor: "#F3F4F6",
    padding: 20,
  },

  logoContainer: {
    alignItems: "center",
    marginBottom: 30,
  },

  logo: {
    fontSize: 36,
    fontWeight: "bold",
    color: "#131921",
  },

  subtitle: {
    color: "#6B7280",
    marginTop: 5,
  },

  card: {
    backgroundColor: "#FFFFFF",
    padding: 25,
    borderRadius: 15,
    borderWidth: 1,
    borderColor: "#E5E7EB",
  },

  title: {
    fontSize: 27,
    fontWeight: "bold",
    marginBottom: 25,
  },

  label: {
    fontWeight: "600",
    marginBottom: 8,
  },

  input: {
    borderWidth: 1,
    borderColor: "#D1D5DB",
    padding: 14,
    borderRadius: 8,
    marginBottom: 20,
    backgroundColor: "#FFFFFF",
  },

  loginButton: {
    backgroundColor: "#55beef",
    padding: 15,
    borderRadius: 8,
    alignItems: "center",
  },

  loginButtonText: {
    fontSize: 16,
    fontWeight: "bold",
  },

  forgot: {
    color: "#007185",
    marginTop: 15,
  },

  registerContainer: {
    alignItems: "center",
    marginTop: 25,
  },

  registerText: {
    color: "#007185",
    fontWeight: "bold",
    marginTop: 8,
  },
});