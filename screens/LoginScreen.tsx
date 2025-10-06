"use client"

import { useState } from "react"
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  Alert,
} from "react-native"
import { SafeAreaView } from "react-native-safe-area-context"
import { EyeIcon, EyeSlashIcon, EnvelopeIcon, LockClosedIcon } from "react-native-heroicons/outline"
import Button from "../components/ui/Button"

export default function LoginScreen({ navigation }: any) {
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [showPassword, setShowPassword] = useState(false)
  const [loading, setLoading] = useState(false)

  const handleLogin = async () => {
    if (!email || !password) {
      Alert.alert("Error", "Please fill in all fields")
      return
    }

    setLoading(true)
    // Simulate API call
    setTimeout(() => {
      setLoading(false)
      // Navigate to main app
      navigation.replace("Discovery")
    }, 2000)
  }

  return (
    <SafeAreaView className="flex-1 bg-white">
      <KeyboardAvoidingView behavior={Platform.OS === "ios" ? "padding" : "height"} className="flex-1">
        <ScrollView className="flex-1" showsVerticalScrollIndicator={false}>
          <View className="flex-1 px-6 pt-12">
            {/* Header */}
            <View className="items-center mb-12">
              <View className="bg-primary-50 w-20 h-20 rounded-2xl items-center justify-center mb-6 border border-primary-100">
                <LockClosedIcon size={32} color="#a87f5a" />
              </View>
              <Text className="text-3xl font-bold text-neutral-900 mb-2">Welcome Back</Text>
              <Text className="text-neutral-600 text-center text-base">Sign in to continue to your account</Text>
            </View>

            {/* Form */}
            <View className="space-y-6">
              {/* Email Input */}
              <View>
                <Text className="text-neutral-700 font-medium mb-2">Email Address</Text>
                <View className="relative">
                  <View className="absolute left-4 top-4 z-10">
                    <EnvelopeIcon size={20} color="#9a9a9a" />
                  </View>
                  <TextInput
                    value={email}
                    onChangeText={setEmail}
                    placeholder="Enter your email"
                    placeholderTextColor="#9a9a9a"
                    keyboardType="email-address"
                    autoCapitalize="none"
                    className="bg-neutral-50 border border-neutral-200 rounded-xl py-4 pl-12 pr-4 text-neutral-900 text-base"
                  />
                </View>
              </View>

              {/* Password Input */}
              <View>
                <Text className="text-neutral-700 font-medium mb-2">Password</Text>
                <View className="relative">
                  <View className="absolute left-4 top-4 z-10">
                    <LockClosedIcon size={20} color="#9a9a9a" />
                  </View>
                  <TextInput
                    value={password}
                    onChangeText={setPassword}
                    placeholder="Enter your password"
                    placeholderTextColor="#9a9a9a"
                    secureTextEntry={!showPassword}
                    className="bg-neutral-50 border border-neutral-200 rounded-xl py-4 pl-12 pr-12 text-neutral-900 text-base"
                  />
                  <TouchableOpacity onPress={() => setShowPassword(!showPassword)} className="absolute right-4 top-4">
                    {showPassword ? <EyeSlashIcon size={20} color="#9a9a9a" /> : <EyeIcon size={20} color="#9a9a9a" />}
                  </TouchableOpacity>
                </View>
              </View>

              {/* Forgot Password */}
              <View className="items-end">
                <TouchableOpacity onPress={() => navigation.navigate("ForgotPassword")}>
                  <Text className="text-primary-600 font-medium">Forgot Password?</Text>
                </TouchableOpacity>
              </View>

              {/* Login Button */}
              <Button title="Sign In" onPress={handleLogin} loading={loading} className="mt-8" />

              {/* Divider */}
              <View className="flex-row items-center my-8">
                <View className="flex-1 h-px bg-neutral-200" />
                <Text className="mx-4 text-neutral-500 text-sm">or</Text>
                <View className="flex-1 h-px bg-neutral-200" />
              </View>

              {/* Register Link */}
              <View className="flex-row justify-center items-center">
                <Text className="text-neutral-600">Don't have an account? </Text>
                <TouchableOpacity onPress={() => navigation.navigate("Register")}>
                  <Text className="text-primary-600 font-semibold">Sign Up</Text>
                </TouchableOpacity>
              </View>
            </View>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  )
}
