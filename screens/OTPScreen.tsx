"use client"

import { useState, useRef, useEffect } from "react"
import { View, Text, TextInput, TouchableOpacity, Alert } from "react-native"
import { SafeAreaView } from "react-native-safe-area-context"
import { ArrowLeftIcon, ShieldCheckIcon } from "react-native-heroicons/outline"
import Button from "../components/ui/Button"

export default function OTPScreen({ navigation, route }: any) {
  const { email } = route.params || {}
  const [otp, setOtp] = useState(["", "", "", "", "", ""])
  const [loading, setLoading] = useState(false)
  const [resendLoading, setResendLoading] = useState(false)
  const [timer, setTimer] = useState(60)
  const inputRefs = useRef<TextInput[]>([])

  useEffect(() => {
    const interval = setInterval(() => {
      setTimer((prev) => (prev > 0 ? prev - 1 : 0))
    }, 1000)

    return () => clearInterval(interval)
  }, [])

  const handleOtpChange = (value: string, index: number) => {
    const newOtp = [...otp]
    newOtp[index] = value
    setOtp(newOtp)

    // Auto-focus next input
    if (value && index < 5) {
      inputRefs.current[index + 1]?.focus()
    }
  }

  const handleKeyPress = (key: string, index: number) => {
    if (key === "Backspace" && !otp[index] && index > 0) {
      inputRefs.current[index - 1]?.focus()
    }
  }

  const handleVerifyOTP = async () => {
    const otpCode = otp.join("")
    if (otpCode.length !== 6) {
      Alert.alert("Error", "Please enter the complete 6-digit code")
      return
    }

    setLoading(true)
    // Simulate API call
    setTimeout(() => {
      setLoading(false)
      Alert.alert("Verification Successful", "Your email has been verified successfully!", [
        { text: "OK", onPress: () => navigation.navigate("Login") },
      ])
    }, 2000)
  }

  const handleResendOTP = async () => {
    if (timer > 0) return

    setResendLoading(true)
    // Simulate API call
    setTimeout(() => {
      setResendLoading(false)
      setTimer(60)
      setOtp(["", "", "", "", "", ""])
      Alert.alert("Code Sent", "A new verification code has been sent to your email")
    }, 1500)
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
              <ShieldCheckIcon size={32} color="#a87f5a" />
            </View>
            <Text className="text-3xl font-bold text-neutral-900 mb-2">Verify Your Email</Text>
            <Text className="text-neutral-600 text-center text-base leading-relaxed px-4">
              We've sent a 6-digit verification code to
            </Text>
            <Text className="text-primary-600 font-semibold text-base mt-1">{email || "your email address"}</Text>
          </View>

          {/* OTP Input */}
          <View className="mb-8">
            <Text className="text-neutral-700 font-medium mb-4 text-center">Enter Verification Code</Text>
            <View className="flex-row justify-center space-x-3">
              {otp.map((digit, index) => (
                <TextInput
                  key={index}
                  ref={(ref) => (inputRefs.current[index] = ref!)}
                  value={digit}
                  onChangeText={(value) => handleOtpChange(value, index)}
                  onKeyPress={({ nativeEvent }) => handleKeyPress(nativeEvent.key, index)}
                  placeholder="0"
                  placeholderTextColor="#d1d1d1"
                  keyboardType="numeric"
                  maxLength={1}
                  className="w-12 h-14 bg-neutral-50 border border-neutral-200 rounded-xl text-center text-xl font-semibold text-neutral-900"
                  style={{ marginHorizontal: 4 }}
                />
              ))}
            </View>
          </View>

          {/* Timer and Resend */}
          <View className="items-center mb-8">
            {timer > 0 ? (
              <Text className="text-neutral-500 text-sm">Resend code in {timer}s</Text>
            ) : (
              <TouchableOpacity onPress={handleResendOTP} disabled={resendLoading}>
                <Text className="text-primary-600 font-semibold">{resendLoading ? "Sending..." : "Resend Code"}</Text>
              </TouchableOpacity>
            )}
          </View>

          {/* Verify Button */}
          <Button title="Verify Code" onPress={handleVerifyOTP} loading={loading} className="mb-6" />

          {/* Help Text */}
          <View className="bg-neutral-50 rounded-2xl p-6 border border-neutral-100">
            <Text className="text-neutral-600 text-sm text-center leading-relaxed">
              Didn't receive the code? Check your spam folder or try resending after the timer expires.
            </Text>
          </View>
        </View>
      </View>
    </SafeAreaView>
  )
}
