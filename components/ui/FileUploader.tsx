import { View, Text, TouchableOpacity, Alert } from "react-native"
import { Ionicons } from "@expo/vector-icons"
import * as DocumentPicker from "expo-document-picker"

interface FileUploaderProps {
  label: string
  onFileSelect: (file: any) => void
  selectedFile: any
  verificationStatus: "pending" | "verified" | "rejected"
}

export function FileUploader({ label, onFileSelect, selectedFile, verificationStatus }: FileUploaderProps) {
  const handleFilePick = async () => {
    try {
      const result = await DocumentPicker.getDocumentAsync({
        type: ["image/*", "application/pdf"],
        copyToCacheDirectory: true,
      })

      if (!result.canceled && result.assets[0]) {
        onFileSelect(result.assets[0])
      }
    } catch (error) {
      Alert.alert("Error", "Failed to pick document")
    }
  }

  const getStatusColor = () => {
    switch (verificationStatus) {
      case "verified":
        return "#10B981"
      case "rejected":
        return "#EF4444"
      case "pending":
        return "#a87f5a"
      default:
        return "#6B7280"
    }
  }

  const getStatusIcon = () => {
    switch (verificationStatus) {
      case "verified":
        return "checkmark-circle"
      case "rejected":
        return "close-circle"
      case "pending":
        return "time"
      default:
        return "document-outline"
    }
  }

  return (
    <View className="mb-4">
      <Text className="text-base font-medium text-neutral-900 mb-2">{label}</Text>

      <TouchableOpacity
        onPress={handleFilePick}
        className="border-2 border-dashed border-neutral-200 rounded-xl p-4 bg-neutral-50"
        activeOpacity={0.7}
      >
        <View className="items-center">
          <View className="w-12 h-12 rounded-full bg-white items-center justify-center mb-3">
            <Ionicons name="cloud-upload-outline" size={24} color="#a87f5a" />
          </View>

          {selectedFile ? (
            <View className="items-center">
              <Text className="text-neutral-900 font-medium mb-1">{selectedFile.name}</Text>
              <Text className="text-neutral-500 text-sm">{(selectedFile.size / 1024 / 1024).toFixed(2)} MB</Text>
            </View>
          ) : (
            <View className="items-center">
              <Text className="text-neutral-700 font-medium mb-1">Tap to upload {label}</Text>
              <Text className="text-neutral-500 text-sm">JPG, PNG or PDF (max 5MB)</Text>
            </View>
          )}
        </View>
      </TouchableOpacity>

      {selectedFile && (
        <View className="flex-row items-center mt-2 px-2">
          <Ionicons name={getStatusIcon()} size={16} color={getStatusColor()} />
          <Text className="ml-2 text-sm font-medium" style={{ color: getStatusColor() }}>
            {verificationStatus === "verified" && "Verified"}
            {verificationStatus === "rejected" && "Rejected - Please reupload"}
            {verificationStatus === "pending" && "Under Review"}
          </Text>
        </View>
      )}
    </View>
  )
}
