import { TouchableOpacity, Text, ActivityIndicator } from "react-native"
import { LinearGradient } from "expo-linear-gradient"

interface GradientButtonProps {
  title: string
  onPress: () => void
  disabled?: boolean
  loading?: boolean
  className?: string
}

export function GradientButton({
  title,
  onPress,
  disabled = false,
  loading = false,
  className = "",
}: GradientButtonProps) {
  return (
    <TouchableOpacity
      onPress={onPress}
      disabled={disabled || loading}
      className={`rounded-xl overflow-hidden ${disabled ? "opacity-50" : ""} ${className}`}
      activeOpacity={0.8}
    >
      <LinearGradient
        colors={["#a87f5a", "#8b6f47"]}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 0 }}
        className="py-4 px-6 items-center justify-center"
      >
        {loading ? (
          <ActivityIndicator color="#fff" />
        ) : (
          <Text className="text-white font-semibold text-base">{title}</Text>
        )}
      </LinearGradient>
    </TouchableOpacity>
  )
}
