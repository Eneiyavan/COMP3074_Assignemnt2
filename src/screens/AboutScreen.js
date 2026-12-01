// ============================================================================
// AboutScreen.js  -  THE ABOUT SCREEN
// ----------------------------------------------------------------------------
// PURPOSE:
//   Shows the student's full name (as in college records) and student ID, as
//   required by the assignment. It also has a button to go back to the Main
//   screen, satisfying "navigate from About back to Main".
// ============================================================================

import React from 'react';
import { View, Text, Pressable, StyleSheet } from 'react-native';

// TODO: replace these two values with YOUR details before submitting.
const FULL_NAME = 'Eneiyavan Sivaganesan';
const STUDENT_ID = '101584721';

// "navigation" is given to every screen automatically by React Navigation.
// We use it to move to another screen.
export default function AboutScreen({ navigation }) {
  return (
    <View style={styles.container}>
      <Text style={styles.label}>Full name</Text>
      <Text style={styles.value}>{FULL_NAME}</Text>

      <Text style={styles.label}>Student ID</Text>
      <Text style={styles.value}>{STUDENT_ID}</Text>

      {/* navigation.navigate('Main') switches to the screen named "Main"
          (the name we gave it in App.js). */}
      <Pressable
        onPress={() => navigation.navigate('Main')}
        style={({ pressed }) => [styles.button, pressed && styles.pressed]}
      >
        <Text style={styles.buttonText}>Back to Pay Calculator</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 24 },
  label: { fontSize: 14, fontWeight: '600', color: '#555555', marginTop: 16 },
  value: { fontSize: 22, fontWeight: '700', color: '#1f4e5f', marginTop: 4 },
  button: {
    marginTop: 32,
    paddingVertical: 12,
    borderRadius: 8,
    alignItems: 'center',
    backgroundColor: '#1f4e5f',
  },
  buttonText: { color: '#ffffff', fontSize: 16, fontWeight: '600' },
  pressed: { opacity: 0.6 },
});
