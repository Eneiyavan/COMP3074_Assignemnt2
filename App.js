// ============================================================================
// App.js  -  ENTRY POINT OF THE APPLICATION
// ----------------------------------------------------------------------------
// PURPOSE:
//   This is the first file React Native runs. Its only job is to set up
//   NAVIGATION: a navigation DRAWER (the slide-out side menu) that contains
//   the two screens required by the assignment: Main and About.
// ============================================================================

// This import MUST be the very first line. The drawer uses the gesture handler
// library (swiping the drawer open), and it needs to load before anything else.
import 'react-native-gesture-handler';

import React from 'react';

// NavigationContainer: wraps the whole app and stores the navigation state
// (which screen is currently showing).
import { NavigationContainer } from '@react-navigation/native';

// createDrawerNavigator: creates the drawer (side menu) navigator.
import { createDrawerNavigator } from '@react-navigation/drawer';

// The two screens of the app (each one lives in its own file).
import MainScreen from './src/screens/MainScreen';
import AboutScreen from './src/screens/AboutScreen';

// Create the drawer. It gives us two components: Drawer.Navigator and Drawer.Screen.
const Drawer = createDrawerNavigator();

export default function App() {
  return (
    <NavigationContainer>
      {/* initialRouteName: the screen shown when the app first opens. */}
      <Drawer.Navigator
        initialRouteName="Main"
        screenOptions={{
          headerStyle: { backgroundColor: '#1f4e5f' }, // top bar colour
          headerTintColor: '#ffffff', // colour of the title and the menu icon
        }}
      >
        {/* Each Drawer.Screen becomes an ITEM in the drawer menu.
            "name" is the ID used for navigation; options.title is the text shown. */}
        <Drawer.Screen
          name="Main"
          component={MainScreen}
          options={{ title: 'Pay Calculator' }}
        />
        <Drawer.Screen
          name="About"
          component={AboutScreen}
          options={{ title: 'About' }}
        />
      </Drawer.Navigator>
    </NavigationContainer>
  );
}
