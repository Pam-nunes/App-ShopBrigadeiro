import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { Text } from "react-native";

import HomeScreen from "../screens/HomeScreen";
import ProfileScreen from "../screens/ProfileScreen";
import LoginScreen from "../screens/LoginScreen";
import RegisterScreen from "../screens/RegisterScreen";
import CreateAdScreen from "../screens/CreateAdScreen";
import MyAdsScreen from "../screens/MyAdsScreen";

const Stack = createNativeStackNavigator();
const Tab = createBottomTabNavigator();

function Tabs() {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarActiveTintColor: "#5C2D0E",
        tabBarInactiveTintColor: "#999",
        tabBarStyle: { backgroundColor: "#FFF" },
        tabBarIcon: ({ color }) => {
          const icone = route.name === "HomeTab" ? "🏠" : "👤";
          return <Text style={{ fontSize: 20, color }}>{icone}</Text>;
        },
      })}
    >
      <Tab.Screen
        name="HomeTab"
        component={HomeScreen}
        options={{ title: "Início" }}
      />
      <Tab.Screen
        name="ProfileTab"
        component={ProfileScreen}
        options={{ title: "Perfil" }}
      />
    </Tab.Navigator>
  );
}

export function HomeStack() {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="MainTabs" component={Tabs} />
      <Stack.Screen name="Login" component={LoginScreen} />
      <Stack.Screen name="Register" component={RegisterScreen} />
      <Stack.Screen name="CreateAd" component={CreateAdScreen} />
      <Stack.Screen name="MyAds" component={MyAdsScreen} />
    </Stack.Navigator>
  );
}