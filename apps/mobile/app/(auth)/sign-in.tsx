import { useAuthActions } from "@convex-dev/auth/react";
import { Link, useRouter } from "expo-router";
import { useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  KeyboardAvoidingView,
  Platform,
} from "react-native";

export default function SignIn() {
  const { signIn } = useAuthActions();
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async () => {
    setError("");
    setLoading(true);
    try {
      await signIn("password", { email, password, flow: "signIn" });
      router.replace("/(tabs)/links");
    } catch {
      setError("Invalid email or password");
    } finally {
      setLoading(false);
    }
  };

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === "ios" ? "padding" : "height"}
      className="flex-1 bg-gray-50"
    >
      <View className="flex-1 justify-center px-6">
        <Text className="mb-2 text-center text-3xl font-bold text-green-600">
          Watermelon
        </Text>
        <Text className="mb-8 text-center text-gray-600">
          Sign in to your account
        </Text>

        {error ? (
          <View className="mb-4 rounded-lg bg-red-50 p-3">
            <Text className="text-sm text-red-600">{error}</Text>
          </View>
        ) : null}

        <TextInput
          value={email}
          onChangeText={setEmail}
          placeholder="Email"
          keyboardType="email-address"
          autoCapitalize="none"
          className="mb-3 rounded-lg border border-gray-300 bg-white px-4 py-3 text-base"
        />

        <TextInput
          value={password}
          onChangeText={setPassword}
          placeholder="Password"
          secureTextEntry
          className="mb-4 rounded-lg border border-gray-300 bg-white px-4 py-3 text-base"
        />

        <TouchableOpacity
          onPress={handleSubmit}
          disabled={loading}
          className="rounded-lg bg-green-600 py-3"
          style={{ opacity: loading ? 0.6 : 1 }}
        >
          <Text className="text-center text-base font-semibold text-white">
            {loading ? "Signing in..." : "Sign In"}
          </Text>
        </TouchableOpacity>

        <View className="mt-6 flex-row justify-center">
          <Text className="text-gray-600">Don&apos;t have an account? </Text>
          <Link href="/(auth)/sign-up" className="font-semibold text-green-600">
            Sign up
          </Link>
        </View>
      </View>
    </KeyboardAvoidingView>
  );
}
