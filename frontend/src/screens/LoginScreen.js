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

export default function LoginScreen({ navigation }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = () => {
    if (!email || !password) {
      Alert.alert("Error", "Please enter email and password");
      return;
    }

    // Temporary frontend login
    navigation.replace("Home");
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <View style={styles.logoContainer}>
        <Text style={styles.logo}>🐟 𝙈𝙄𝙈𝙄𝙎𝘼𝙇 𝙁𝙄𝙎𝙃 𝙈𝘼𝙍𝙆𝙀𝙏 🐟</Text>
        <Text style={styles.logoSub}>Your Shopping Destination</Text>
      </View>

      <View style={styles.card}>
        <Text style={styles.title}>Sign in</Text>

        <Text style={styles.label}>Email or mobile number</Text>

        <TextInput
          style={styles.input}
          placeholder="Enter email or mobile"
          value={email}
          onChangeText={setEmail}
          autoCapitalize="none"
        />

        <Text style={styles.label}>Password</Text>

        <TextInput
          style={styles.input}
          placeholder="Enter password"
          value={password}
          onChangeText={setPassword}
          secureTextEntry
        />

        <TouchableOpacity style={styles.loginButton} onPress={handleLogin}>
          <Text style={styles.loginButtonText}>Login</Text>
        </TouchableOpacity>

        <Text style={styles.terms}>
          By continuing, you agree to our Terms and Conditions.
        </Text>

        <TouchableOpacity>
          <Text style={styles.forgot}>Forgot password?</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.newAccount}>
        <Text style={styles.newAccountText}>New to 🐟 𝙈𝙄𝙈𝙄𝙎𝘼𝙇 𝙁𝙄𝙎𝙃 𝙈𝘼𝙍𝙆𝙀𝙏 🐟?</Text>

        <TouchableOpacity
          style={styles.registerButton}
          onPress={() => navigation.navigate("Register")}
        >
          <Text style={styles.registerButtonText}>
            Create your account
          </Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    backgroundColor: "#F3F4F6",
    padding: 20,
    justifyContent: "center",
  },

  logoContainer: {
    alignItems: "center",
    marginBottom: 25,
  },

  logo: {
    fontSize: 32,
    fontWeight: "bold",
    color: "#131921",
  },

  logoSub: {
    color: "#6B7280",
    marginTop: 5,
  },

  card: {
    backgroundColor: "#FFFFFF",
    padding: 22,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "#E5E7EB",
  },

  title: {
    fontSize: 28,
    fontWeight: "bold",
    marginBottom: 25,
    color: "#222222",
  },

  label: {
    fontSize: 14,
    fontWeight: "600",
    marginBottom: 8,
  },

  input: {
    borderWidth: 1,
    borderColor: "#D1D5DB",
    borderRadius: 8,
    padding: 13,
    marginBottom: 18,
    backgroundColor: "#FFFFFF",
  },

  loginButton: {
    backgroundColor: "#FF9900",
    padding: 14,
    borderRadius: 8,
    alignItems: "center",
  },

  loginButtonText: {
    fontWeight: "bold",
    fontSize: 16,
    color: "#131921",
  },

  terms: {
    fontSize: 12,
    color: "#6B7280",
    marginTop: 18,
    lineHeight: 18,
  },

  forgot: {
    color: "#007185",
    marginTop: 15,
  },

  newAccount: {
    marginTop: 25,
    alignItems: "center",
  },

  newAccountText: {
    color: "#6B7280",
    marginBottom: 12,
  },

  registerButton: {
    width: "100%",
    borderWidth: 1,
    borderColor: "#D1D5DB",
    padding: 13,
    borderRadius: 8,
    alignItems: "center",
    backgroundColor: "#FFFFFF",
  },

  registerButtonText: {
    color: "#222222",
    fontWeight: "600",
  },
});