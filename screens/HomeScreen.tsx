import { View, Text, ScrollView, Image, TouchableOpacity, Dimensions } from 'react-native';
import { Container } from 'components/Container';
import Header from 'components/ui/Header';
import Button from '../components/ui/Button';
import Card from '../components/ui/Card';
import { designStyles, roomTypes, mockUser } from '../data/mockData';
import { ChevronRightIcon, SparklesIcon, CameraIcon, HomeIcon, UserIcon, BeakerIcon } from 'react-native-heroicons/solid';
import SafeAreaView from 'react-native-safe-area-view';

const { width } = Dimensions.get('window');

export default function HomeScreen({ navigation }: any) {
  const featuredDesigns = designStyles.slice(0, 3);
  
  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: '#ffffff' }} forceInset={{ top: 'always' }}>
      <Header />
      
      <ScrollView className="flex-1" showsVerticalScrollIndicator={false}>
        {/* Clean Hero Section */}
        <View className="px-6 pt-6 pb-8 bg-white border-b border-neutral-100">
          <View className="mb-8">
            <Text className="text-2xl font-semibold text-neutral-900 mb-2">
              Good morning, {mockUser.name.split(' ')[0]}
            </Text>
            <Text className="text-neutral-600 text-base">
              Design your perfect space with AI assistance
            </Text>
          </View>
          
          <View className="flex-row space-x-3 gap-3">
            <TouchableOpacity 
              onPress={() => navigation.navigate('Quiz')}
              className="flex-1 bg-primary-600 py-3.5 px-4 rounded-xl"
              activeOpacity={0.8}
            >
              <View className="flex-row items-center justify-center">
                <SparklesIcon size={18} color="white" />
                <Text className="text-white font-medium ml-2">Style Quiz</Text>
              </View>
            </TouchableOpacity>
            
            <TouchableOpacity 
              onPress={() => navigation.navigate('Gallery')}
              className="flex-1 bg-neutral-50 border border-neutral-200 py-3.5 px-4 rounded-xl"
              activeOpacity={0.8}
            >
              <View className="flex-row items-center justify-center">
                <CameraIcon size={18} color="#6b7280" />
                <Text className="text-neutral-700 font-medium ml-2">Gallery</Text>
              </View>
            </TouchableOpacity>
          </View>
        </View>

        {/* Professional Quick Access */}
        <View className="px-6 py-6 bg-white">
          <View className="flex-row justify-between items-center mb-5">
            <Text className="text-lg font-semibold text-neutral-900">Quick Access</Text>
            <TouchableOpacity className="flex-row items-center">
              <Text className="text-primary-600 text-sm font-medium">View all</Text>
              <ChevronRightIcon size={14} color="#a87f5a" className="ml-1" />
            </TouchableOpacity>
          </View>
          
          <View className="flex-row justify-between">
            {[
              { icon: SparklesIcon, label: 'AI Design', bgColor: '#fef7f0' },
              { icon: HomeIcon, label: 'Projects', bgColor: '#f0f9ff' },
              { icon: UserIcon, label: 'Consult', bgColor: '#f0fdf4' },
              { icon: BeakerIcon, label: 'AR View', bgColor: '#fffbeb' },
            ].map((item, index) => (
              <TouchableOpacity 
                key={index}
                className="items-center flex-1"
                activeOpacity={0.7}
              >
                <View 
                  className="w-16 h-16 rounded-2xl items-center justify-center mb-3 border border-neutral-100"
                  style={{ backgroundColor: item.bgColor }}
                >
                  <item.icon size={24} color="#6b7280" />
                </View>
                <Text className="text-xs font-medium text-center text-neutral-700">
                  {item.label}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        {/* Clean Featured Styles */}
        <View className="px-6 py-6 bg-neutral-50">
          <View className="flex-row justify-between items-center mb-5">
            <View>
              <Text className="text-lg font-semibold text-neutral-900">Featured Styles</Text>
              <Text className="text-sm text-neutral-600">Trending interior designs</Text>
            </View>
            <TouchableOpacity className="flex-row items-center">
              <Text className="text-primary-600 text-sm font-medium">View all</Text>
              <ChevronRightIcon size={14} color="#a87f5a" className="ml-1" />
            </TouchableOpacity>
          </View>
          
          <ScrollView horizontal showsHorizontalScrollIndicator={false}>
            {featuredDesigns.map((style, index) => (
              <TouchableOpacity
                key={style.id}
                onPress={() => navigation.navigate('StyleDetail', { style })}
                activeOpacity={0.9}
                style={{ marginRight: 16, width: width * 0.7 }}
              >
                <View className="bg-white rounded-2xl overflow-hidden border border-neutral-100">
                  <View className="relative">
                    <Image 
                      source={{ uri: style.image }} 
                      className="w-full h-40"
                      style={{ backgroundColor: '#f5f5f5' }}
                    />
                    <View className="absolute top-3 right-3 bg-white rounded-full px-2 py-1 border border-neutral-100">
                      <Text className="text-xs font-medium text-neutral-700">#{index + 1}</Text>
                    </View>
                  </View>
                  
                  <View className="p-4">
                    <Text className="text-base font-semibold text-neutral-900 mb-1">
                      {style.name}
                    </Text>
                    <Text className="text-neutral-600 text-sm mb-4 leading-relaxed">
                      {style.description}
                    </Text>
                    
                    <View className="flex-row justify-between items-center">
                      <View className="bg-primary-50 rounded-lg px-3 py-1.5">
                        <Text className="text-primary-700 font-medium text-sm">Explore</Text>
                      </View>
                      <View className="flex-row items-center">
                        <Text className="text-xs text-neutral-500 mr-1">125 designs</Text>
                        <ChevronRightIcon size={12} color="#9a9a9a" />
                      </View>
                    </View>
                  </View>
                </View>
              </TouchableOpacity>
            ))}
          </ScrollView>
        </View>

        {/* Professional Room Types */}
        <View className="px-6 py-6 bg-white">
          <View className="flex-row justify-between items-center mb-5">
            <View>
              <Text className="text-lg font-semibold text-neutral-900">Browse by Room</Text>
              <Text className="text-sm text-neutral-600">Find designs for every space</Text>
            </View>
            <TouchableOpacity className="flex-row items-center">
              <Text className="text-primary-600 text-sm font-medium">All rooms</Text>
              <ChevronRightIcon size={14} color="#a87f5a" className="ml-1" />
            </TouchableOpacity>
          </View>
          
          <View className="flex-row flex-wrap justify-between">
            {roomTypes.map((room, index) => (
              <TouchableOpacity 
                key={room.id} 
                className="w-[48%] mb-4"
                onPress={() => navigation.navigate('RoomDesigns', { room })}
                activeOpacity={0.8}
              >
                <View className="bg-white border border-neutral-100 rounded-2xl p-4">
                  <View className="bg-primary-50 w-12 h-12 rounded-xl items-center justify-center mb-3">
                    <SparklesIcon size={20} color="#a87f5a" />
                  </View>
                  <Text className="font-semibold text-neutral-900 mb-1">
                    {room.name}
                  </Text>
                  <Text className="text-xs text-neutral-500">240+ designs</Text>
                </View>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        {/* Clean Inspiration Section */}
        <View className="px-6 py-8 bg-neutral-50 border-t border-neutral-100">
          <View className="items-center">
            <View className="bg-primary-50 w-16 h-16 rounded-2xl items-center justify-center mb-4 border border-primary-100">
              <SparklesIcon size={24} color="#a87f5a" />
            </View>
            
            <Text className="text-xl font-semibold text-neutral-900 text-center mb-2">
              Get Inspired
            </Text>
            <Text className="text-neutral-600 text-center mb-6 text-base leading-relaxed px-4">
              Discover beautiful interiors tailored to your style preferences
            </Text>
            
            <TouchableOpacity 
              onPress={() => navigation.navigate('Gallery')}
              className="bg-primary-600 py-3.5 px-8 rounded-xl"
              activeOpacity={0.8}
            >
              <Text className="text-white font-medium text-base">Explore Gallery</Text>
            </TouchableOpacity>
          </View>
        </View>
        
        {/* Bottom spacing */}
        <View className="h-4" />
      </ScrollView>
    </SafeAreaView>
  );
}

// import React, { useState } from "react";
// import {
//   View,
//   Text,
//   ScrollView,
//   Image,
//   TouchableOpacity,
//   FlatList,
//   StyleSheet,
//   useColorScheme,
// } from "react-native";
// import SafeAreaView from "react-native-safe-area-view";
// import Header from "components/ui/Header";
// import { ChevronRightIcon, SparklesIcon, CameraIcon, HomeIcon, UserIcon, BeakerIcon } from "react-native-heroicons/solid";
// import { LinearGradient } from "expo-linear-gradient";
// // import { Colors } from "../constants/Colors"; // adjust path if needed
// import { mockUser } from "../data/mockData";
// import { Colors } from "react-native/Libraries/NewAppScreen";

// const CATEGORIES = ["All", "Modern", "Minimalist", "Classic"];

// const GALLERY = [
//   { id: "1", category: "Modern", uri: "https://picsum.photos/400/300?random=1" },
//   { id: "2", category: "Minimalist", uri: "https://picsum.photos/400/300?random=2" },
//   { id: "3", category: "Classic", uri: "https://picsum.photos/400/300?random=3" },
//   { id: "4", category: "Modern", uri: "https://picsum.photos/400/300?random=4" },
//   { id: "5", category: "Minimalist", uri: "https://picsum.photos/400/300?random=5" },
// ];

// export default function HomeScreen({ navigation }: any) {
//   const [selected, setSelected] = useState<string>("All");
//   const colorScheme = useColorScheme();
//   const theme = Colors ? Colors[colorScheme ?? "light"] : { background: "#fff", text: "#111", icon: "#9ca3af" };

//   const filteredData = selected === "All" ? GALLERY : GALLERY.filter((i) => i.category === selected);

//   return (
//     <SafeAreaView style={{ flex: 1, backgroundColor: "#ffffff" }} forceInset={{ top: "always" }}>
//       <Header />

//       <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: 20 }}>
//         {/* Hero */}
//         <View style={{ paddingHorizontal: 24, paddingTop: 24, paddingBottom: 20, backgroundColor: "#fff", borderBottomWidth: 1, borderBottomColor: "#f3f4f6" }}>
//           <View style={{ marginBottom: 16 }}>
//             <Text style={{ fontSize: 22, fontWeight: "600", color: "#111", marginBottom: 6 }}>
//               Good morning, {mockUser.name.split(" ")[0]}
//             </Text>
//             <Text style={{ color: "#6b7280", fontSize: 14 }}>Design your perfect space with AI assistance</Text>
//           </View>

//           <View style={{ flexDirection: "row", gap: 12 }}>
//             <TouchableOpacity onPress={() => navigation.navigate("Quiz")} activeOpacity={0.8} style={{ flex: 1, backgroundColor: "#a87f5a", paddingVertical: 14, borderRadius: 14, alignItems: "center", justifyContent: "center" }}>
//               <View style={{ flexDirection: "row", alignItems: "center" }}>
//                 <SparklesIcon size={18} color="white" />
//                 <Text style={{ color: "#fff", fontWeight: "500", marginLeft: 8 }}>Style Quiz</Text>
//               </View>
//             </TouchableOpacity>

//             <TouchableOpacity onPress={() => navigation.navigate("Gallery")} activeOpacity={0.8} style={{ flex: 1, backgroundColor: "#f8fafc", borderWidth: 1, borderColor: "#e5e7eb", paddingVertical: 14, borderRadius: 14, alignItems: "center", justifyContent: "center" }}>
//               <View style={{ flexDirection: "row", alignItems: "center" }}>
//                 <CameraIcon size={18} color="#6b7280" />
//                 <Text style={{ color: "#374151", fontWeight: "500", marginLeft: 8 }}>Gallery</Text>
//               </View>
//             </TouchableOpacity>
//           </View>
//         </View>

//         {/* Quick Access */}
//         <View style={{ paddingHorizontal: 24, paddingVertical: 20, backgroundColor: "#fff" }}>
//           <View style={{ flexDirection: "row", justifyContent: "space-between", alignItems: "center", marginBottom: 12 }}>
//             <Text style={{ fontSize: 16, fontWeight: "600", color: "#111" }}>Quick Access</Text>
//             <TouchableOpacity style={{ flexDirection: "row", alignItems: "center" }}>
//               <Text style={{ color: "#a87f5a", fontSize: 13, fontWeight: "500" }}>View all</Text>
//               <ChevronRightIcon size={14} color="#a87f5a" />
//             </TouchableOpacity>
//           </View>

//           <View style={{ flexDirection: "row", justifyContent: "space-between" }}>
//             {[
//               { icon: SparklesIcon, label: "AI Design", bgColor: "#fef7f0" },
//               { icon: HomeIcon, label: "Projects", bgColor: "#f0f9ff" },
//               { icon: UserIcon, label: "Consult", bgColor: "#f0fdf4" },
//               { icon: BeakerIcon, label: "AR View", bgColor: "#fffbeb" },
//             ].map((item, idx) => (
//               <TouchableOpacity key={idx} activeOpacity={0.75} style={{ alignItems: "center", flex: 1 }}>
//                 <View style={{ width: 64, height: 64, borderRadius: 20, alignItems: "center", justifyContent: "center", marginBottom: 10, borderWidth: 1, borderColor: "#f3f4f6", backgroundColor: item.bgColor }}>
//                   <item.icon size={22} color="#6b7280" />
//                 </View>
//                 <Text style={{ fontSize: 12, fontWeight: "600", color: "#374151", textAlign: "center" }}>{item.label}</Text>
//               </TouchableOpacity>
//             ))}
//           </View>
//         </View>

//         {/* Design Inspiration (new) */}
//         <View style={{ paddingHorizontal: 20, paddingTop: 20, backgroundColor: "#fff" }}>
//           <Text style={{ fontSize: 22, fontWeight: "700", marginBottom: 12 }}>✨ Design Inspiration</Text>

//           <View style={styles.filterRow}>
//             {CATEGORIES.map((cat) => (
//               <TouchableOpacity
//                 key={cat}
//                 onPress={() => setSelected(cat)}
//                 style={[
//                   styles.filterButton,
//                   {
//                     borderColor: theme.icon ?? "#e5e7eb",
//                     backgroundColor: selected === cat ? "#00F2FE" : theme.background,
//                   },
//                 ]}
//               >
//                 <Text style={[styles.filterText, { color: selected === cat ? theme.background : theme.text }]}>{cat}</Text>
//               </TouchableOpacity>
//             ))}
//           </View>

//           <FlatList
//             data={filteredData}
//             keyExtractor={(item) => item.id}
//             numColumns={2}
//             renderItem={({ item }) => (
//               <View style={styles.card}>
//                 <Image source={{ uri: item.uri }} style={styles.image} />
//                 <Text style={[styles.caption, { color: theme.text }]}>{item.category}</Text>
//               </View>
//             )}
//             scrollEnabled={false} // allow parent ScrollView to handle scrolling
//           />

//           <LinearGradient colors={["#4FACFE", "#00F2FE"]} start={{ x: 0, y: 0 }} end={{ x: 1, y: 0 }} style={styles.nextBtn}>
//             <TouchableOpacity onPress={() => navigation.navigate("Catalog")} style={styles.nextBtnInner}>
//               <Text style={styles.nextBtnText}>Next</Text>
//             </TouchableOpacity>
//           </LinearGradient>
//         </View>
//       </ScrollView>
//     </SafeAreaView>
//   );
// }

// const styles = StyleSheet.create({
//   filterRow: { flexDirection: "row", marginBottom: 16, flexWrap: "wrap", paddingTop: 4 },
//   filterButton: {
//     paddingVertical: 6,
//     paddingHorizontal: 12,
//     borderRadius: 20,
//     borderWidth: 1,
//     marginRight: 8,
//     marginBottom: 8,
//   },
//   filterText: { fontSize: 14 },
//   card: { flex: 1, margin: 6, borderRadius: 10, overflow: "hidden" },
//   image: { width: "100%", height: 150, borderRadius: 10 },
//   caption: { textAlign: "center", marginTop: 6, fontSize: 14 },
//   nextBtn: {
//     borderRadius: 12,
//     marginTop: 20,
//     overflow: "hidden",
//     shadowColor: "#000",
//     shadowOpacity: 0.15,
//     shadowOffset: { width: 0, height: 3 },
//     shadowRadius: 6,
//     elevation: 4,
//   },
//   nextBtnInner: { paddingVertical: 14, alignItems: "center" },
//   nextBtnText: { color: "#fff", fontSize: 16, fontWeight: "600" },
// });
