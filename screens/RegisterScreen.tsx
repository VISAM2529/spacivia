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
import {
  EyeIcon,
  EyeSlashIcon,
  EnvelopeIcon,
  LockClosedIcon,
  UserIcon,
  ArrowLeftIcon,
} from "react-native-heroicons/outline"
import Button from "../components/ui/Button"

export default function RegisterScreen({ navigation }: any) {
  const [fullName, setFullName] = useState("")
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [confirmPassword, setConfirmPassword] = useState("")
  const [showPassword, setShowPassword] = useState(false)
  const [showConfirmPassword, setShowConfirmPassword] = useState(false)
  const [loading, setLoading] = useState(false)

  const handleRegister = async () => {
    if (!fullName || !email || !password || !confirmPassword) {
      Alert.alert("Error", "Please fill in all fields")
      return
    }

    if (password !== confirmPassword) {
      Alert.alert("Error", "Passwords do not match")
      return
    }

    if (password.length < 6) {
      Alert.alert("Error", "Password must be at least 6 characters")
      return
    }

    setLoading(true)
    // Simulate API call
    setTimeout(() => {
      setLoading(false)
      Alert.alert("Success", "Account created successfully!", [
        { text: "OK", onPress: () => navigation.navigate("Login") },
      ])
    }, 2000)
  }

  return (
    <SafeAreaView className="flex-1 bg-white">
      <KeyboardAvoidingView behavior={Platform.OS === "ios" ? "padding" : "height"} className="flex-1">
        <ScrollView className="flex-1" showsVerticalScrollIndicator={false}>
          <View className="flex-1 px-6 pt-8">
            {/* Header with Back Button */}
            <View className="flex-row items-center mb-8">
              <TouchableOpacity
                onPress={() => navigation.goBack()}
                className="bg-neutral-50 w-10 h-10 rounded-xl items-center justify-center border border-neutral-200"
              >
                <ArrowLeftIcon size={20} color="#6a6a6a" />
              </TouchableOpacity>
            </View>

            <View className="items-center mb-10">
              <View className="bg-primary-50 w-20 h-20 rounded-2xl items-center justify-center mb-6 border border-primary-100">
                <UserIcon size={32} color="#a87f5a" />
              </View>
              <Text className="text-3xl font-bold text-neutral-900 mb-2">Create Account</Text>
              <Text className="text-neutral-600 text-center text-base">
                Join us to start designing your perfect space
              </Text>
            </View>

            {/* Form */}
            <View className="space-y-6">
              {/* Full Name Input */}
              <View>
                <Text className="text-neutral-700 font-medium mb-2">Full Name</Text>
                <View className="relative">
                  <View className="absolute left-4 top-4 z-10">
                    <UserIcon size={20} color="#9a9a9a" />
                  </View>
                  <TextInput
                    value={fullName}
                    onChangeText={setFullName}
                    placeholder="Enter your full name"
                    placeholderTextColor="#9a9a9a"
                    autoCapitalize="words"
                    className="bg-neutral-50 border border-neutral-200 rounded-xl py-4 pl-12 pr-4 text-neutral-900 text-base"
                  />
                </View>
              </View>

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
                    placeholder="Create a password"
                    placeholderTextColor="#9a9a9a"
                    secureTextEntry={!showPassword}
                    className="bg-neutral-50 border border-neutral-200 rounded-xl py-4 pl-12 pr-12 text-neutral-900 text-base"
                  />
                  <TouchableOpacity onPress={() => setShowPassword(!showPassword)} className="absolute right-4 top-4">
                    {showPassword ? <EyeSlashIcon size={20} color="#9a9a9a" /> : <EyeIcon size={20} color="#9a9a9a" />}
                  </TouchableOpacity>
                </View>
              </View>

              {/* Confirm Password Input */}
              <View>
                <Text className="text-neutral-700 font-medium mb-2">Confirm Password</Text>
                <View className="relative">
                  <View className="absolute left-4 top-4 z-10">
                    <LockClosedIcon size={20} color="#9a9a9a" />
                  </View>
                  <TextInput
                    value={confirmPassword}
                    onChangeText={setConfirmPassword}
                    placeholder="Confirm your password"
                    placeholderTextColor="#9a9a9a"
                    secureTextEntry={!showConfirmPassword}
                    className="bg-neutral-50 border border-neutral-200 rounded-xl py-4 pl-12 pr-12 text-neutral-900 text-base"
                  />
                  <TouchableOpacity
                    onPress={() => setShowConfirmPassword(!showConfirmPassword)}
                    className="absolute right-4 top-4"
                  >
                    {showConfirmPassword ? (
                      <EyeSlashIcon size={20} color="#9a9a9a" />
                    ) : (
                      <EyeIcon size={20} color="#9a9a9a" />
                    )}
                  </TouchableOpacity>
                </View>
              </View>

              {/* Register Button */}
              <Button title="Create Account" onPress={handleRegister} loading={loading} className="mt-8" />

              {/* Terms */}
              <Text className="text-neutral-500 text-sm text-center leading-relaxed">
                By creating an account, you agree to our <Text className="text-primary-600">Terms of Service</Text> and{" "}
                <Text className="text-primary-600">Privacy Policy</Text>
              </Text>

              {/* Login Link */}
              <View className="flex-row justify-center items-center mt-6">
                <Text className="text-neutral-600">Already have an account? </Text>
                <TouchableOpacity onPress={() => navigation.navigate("Login")}>
                  <Text className="text-primary-600 font-semibold">Sign In</Text>
                </TouchableOpacity>
              </View>
            </View>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  )
}
