import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';

import WelcomeScreen from '../screens/auth/WelcomeScreen';
// import LoginScreen from '../screens/auth/LoginScreen';
// import RegisterScreen from '../screens/auth/RegisterScreen';
// import ProfileScreen from '../screens/auth/ProfileScreen';
// import ExploreScreen from '../screens/explore/ExploreScreen';
// import ObjectDetailsScreen from '../screens/explore/ObjectDetailsScreen';
// import MyObjectsScreen from '../screens/objects/MyObjectsScreen';
// import AddEditObjectScreen from '../screens/objects/AddEditObjectScreen';
// import RequestsScreen from '../screens/requests/RequestsScreen';
// import BorrowingsScreen from '../screens/requests/BorrowingsScreen';
// import AdminDashboardScreen from '../screens/admin/AdminDashboardScreen';

const Stack = createNativeStackNavigator();
const Tab = createBottomTabNavigator();

// function StudentTabs() {
//   return (
//     <Tab.Navigator>
//       <Tab.Screen name="Explore" component={ExploreScreen} options={{ title: 'Explorer' }} />
//       <Tab.Screen name="MyObjects" component={MyObjectsScreen} options={{ title: 'Mes objets' }} />
//       <Tab.Screen name="Requests" component={RequestsScreen} options={{ title: 'Demandes' }} />
//       <Tab.Screen name="Borrowings" component={BorrowingsScreen} options={{ title: 'Emprunts' }} />
//       <Tab.Screen name="Profile" component={ProfileScreen} options={{ title: 'Profil' }} />
//     </Tab.Navigator>
//   );
// }

// Pour l'instant tout est accessible : le module A branchera la logique
// connecté / non connecté / admin avec AuthContext.
export default function RootNavigator() {
  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName="Welcome">
        <Stack.Screen name="Welcome" component={WelcomeScreen} options={{ headerShown: false }} />
        {/* <Stack.Screen name="Login" component={LoginScreen} />
        <Stack.Screen name="Register" component={RegisterScreen} />
        <Stack.Screen name="Home" component={StudentTabs} options={{ headerShown: false }} />
        <Stack.Screen name="ObjectDetails" component={ObjectDetailsScreen} />
        <Stack.Screen name="AddEditObject" component={AddEditObjectScreen} />
        <Stack.Screen name="AdminDashboard" component={AdminDashboardScreen} /> */}
      </Stack.Navigator>
    </NavigationContainer>
  );
}