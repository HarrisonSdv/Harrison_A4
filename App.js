import { StatusBar } from "expo-status-bar";
import { StyleSheet, Text, View } from "react-native";
import { NavigationContainer } from "@react-navigation/native";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import EventStack from "./screens/EventStack";
import FavStack from "./screens/FavStack";

/*
 for navigation container
 npm install @react-navigation/native

 for Stack
 npm install @react-navigation/native-stack

 for navigator and screen
 npx expo install react-native-screens react-native-safe-area-context

 for Tab
 npm install @react-navigation/bottom-tabs

 for Icon
 npm install --save react-native-vector-icons

 for Firebase
 npm install firebase

*/

const Tab = createBottomTabNavigator();
export default function App() {
  return (
    <NavigationContainer>
      <Tab.Navigator
        screenOptions={{
          headerShown: false,
        }}
      >
        <Tab.Screen component={EventStack} name="EventStack" />
        <Tab.Screen component={FavStack} name="FavStack" />
      </Tab.Navigator>
    </NavigationContainer>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#2F3737",  // Light gray background
    alignItems: "center",
    justifyContent: "center",
  },
});
