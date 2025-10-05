"use client"

import { useState } from "react"
import { View, Text, TextInput, TouchableOpacity, Alert } from "react-native"
import { SafeAreaView } from "react-native-safe-area-context"
import { EnvelopeIcon, ArrowLeftIcon, KeyIcon } from "react-native-heroicons/outline"
import Button from "../components/ui/Button"

export default function ForgotPasswordScreen({ navigation }: any) {
  const [email, setEmail] = useState("")
  const [loading, setLoading] = useState(false)

  const handleResetPassword = async () => {
    if (!email) {
      Alert.alert("Error", "Please enter your email address")
      return
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!emailRegex.test(email)) {
      Alert.alert("Error", "Please enter a valid email address")
      return
    }

    setLoading(true)
    // Simulate API call
    setTimeout(() => {
      setLoading(false)
      Alert.alert(
        "Reset Link Sent",
        "We have sent a password reset link to your email address. Please check your inbox.",
        [{ text: "OK", onPress: () => navigation.navigate("OTP", { email }) }],
      )
    }, 2000)
  }

  return (
    <SafeAreaView className="flex-1 bg-white">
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

        {/* Content */}
        <View className="flex-1">
          <View className="items-center mb-12">
            <View className="bg-primary-50 w-20 h-20 rounded-2xl items-center justify-center mb-6 border border-primary-100">
              <KeyIcon size={32} color="#a87f5a" />
            </View>
            <Text className="text-3xl font-bold text-neutral-900 mb-2">Forgot Password?</Text>
            <Text className="text-neutral-600 text-center text-base leading-relaxed px-4">
              Don't worry! Enter your email address and we'll send you a reset link
            </Text>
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

            {/* Reset Button */}
            <Button title="Send Reset Link" onPress={handleResetPassword} loading={loading} className="mt-8" />

            {/* Back to Login */}
            <View className="flex-row justify-center items-center mt-8">
              <Text className="text-neutral-600">Remember your password? </Text>
              <TouchableOpacity onPress={() => navigation.navigate("Login")}>
                <Text className="text-primary-600 font-semibold">Sign In</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>

        {/* Bottom Info */}
        <View className="bg-neutral-50 rounded-2xl p-6 border border-neutral-100">
          <Text className="text-neutral-600 text-sm text-center leading-relaxed">
            If you don't receive an email within a few minutes, please check your spam folder or contact support.
          </Text>
        </View>
      </View>
    </SafeAreaView>
  )
}
