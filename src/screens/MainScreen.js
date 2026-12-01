// ============================================================================
// MainScreen.js  -  THE PAY CALCULATOR SCREEN
// ----------------------------------------------------------------------------
// PURPOSE:
//   1. Read three inputs from the user: hours worked, hourly rate, tax rate.
//   2. VALIDATE the inputs so the app never crashes on empty/invalid values.
//   3. Calculate and DISPLAY: Pay, Overtime pay, Total pay, Tax.
// ============================================================================

import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  Pressable,
  ScrollView,
  StyleSheet,
} from 'react-native';

import { calculatePay } from '../utils/calculatePay';

export default function MainScreen() {
  // ---- STATE ---------------------------------------------------------------
  // useState stores data that can change. When a state value changes, React
  // automatically redraws the screen with the new value.

  // What the user types. TextInput always gives us STRINGS, so we start with ''.
  const [hours, setHours] = useState('');
  const [rate, setRate] = useState('');
  const [taxRate, setTaxRate] = useState('');

  // The calculated numbers. null means "nothing calculated yet" (hides results).
  const [result, setResult] = useState(null);

  // A message shown in red when the input is invalid ('' = no error).
  const [error, setError] = useState('');

  // ---- VALIDATION ----------------------------------------------------------
  // Converts a typed string into a number, or returns null if it is not valid.
  // - trim() removes spaces, so "   " counts as empty.
  // - Number('') is 0 in JavaScript, so we must check for empty FIRST.
  // - Number('abc') is NaN ("not a number"), which we reject.
  // - Negative numbers make no sense for hours, rate or tax, so we reject them.
  function toValidNumber(text) {
    if (text.trim() === '') return null;
    const value = Number(text);
    if (Number.isNaN(value) || value < 0) return null;
    return value;
  }

  // ---- BUTTON HANDLER ------------------------------------------------------
  // Runs when the user presses "Calculate".
  function handleCalculate() {
    const hoursValue = toValidNumber(hours);
    const rateValue = toValidNumber(rate);
    const taxValue = toValidNumber(taxRate);

    // Check each field and show a clear message about what is wrong.
    if (hoursValue === null) {
      setResult(null);
      setError('Enter the hours worked as a number (0 or more).');
      return; // stop here so we never calculate with bad data
    }
    if (rateValue === null) {
      setResult(null);
      setError('Enter the hourly rate as a number (0 or more).');
      return;
    }
    if (taxValue === null || taxValue > 100) {
      setResult(null);
      setError('Enter the tax rate as a percentage from 0 to 100.');
      return;
    }

    // All inputs are valid: clear any old error and calculate.
    // The user types tax as a percentage (e.g. 15), but the formula needs a
    // decimal (0.15), so we divide by 100.
    setError('');
    setResult(calculatePay(hoursValue, rateValue, taxValue / 100));
  }

  // Clears the form so the user can start over.
  function handleClear() {
    setHours('');
    setRate('');
    setTaxRate('');
    setResult(null);
    setError('');
  }

  // Formats a number as money with exactly 2 decimals, e.g. 1234.5 -> "$1234.50"
  function money(value) {
    return `$${value.toFixed(2)}`;
  }

  // ---- WHAT IS DRAWN ON SCREEN --------------------------------------------
  return (
    // ScrollView lets the screen scroll so nothing is hidden by the keyboard.
    // keyboardShouldPersistTaps lets the button work even while the keyboard is open.
    <ScrollView
      contentContainerStyle={styles.container}
      keyboardShouldPersistTaps="handled"
    >
      <Text style={styles.heading}>Enter your work details</Text>

      {/* ---------- INPUTS ---------- */}
      <Text style={styles.label}>Hours worked</Text>
      <TextInput
        style={styles.input}
        value={hours}
        onChangeText={setHours} // updates the "hours" state on every key press
        placeholder="e.g. 45"
        keyboardType="decimal-pad" // shows the number keyboard
      />

      <Text style={styles.label}>Hourly rate ($)</Text>
      <TextInput
        style={styles.input}
        value={rate}
        onChangeText={setRate}
        placeholder="e.g. 20"
        keyboardType="decimal-pad"
      />

      <Text style={styles.label}>Tax rate (%)</Text>
      <TextInput
        style={styles.input}
        value={taxRate}
        onChangeText={setTaxRate}
        placeholder="e.g. 15"
        keyboardType="decimal-pad"
      />

      {/* ---------- ERROR MESSAGE (only shown when there is one) ---------- */}
      {error !== '' && <Text style={styles.error}>{error}</Text>}

      {/* ---------- BUTTONS ---------- */}
      <View style={styles.buttonRow}>
        <Pressable
          onPress={handleCalculate}
          style={({ pressed }) => [
            styles.button,
            styles.primary,
            pressed && styles.pressed, // dim the button while it is pressed
          ]}
        >
          <Text style={styles.primaryText}>Calculate</Text>
        </Pressable>

        <Pressable
          onPress={handleClear}
          style={({ pressed }) => [
            styles.button,
            styles.secondary,
            pressed && styles.pressed,
          ]}
        >
          <Text style={styles.secondaryText}>Clear</Text>
        </Pressable>
      </View>

      {/* ---------- RESULTS (only shown after a successful calculation) ---------- */}
      {result !== null && (
        <View style={styles.resultBox}>
          <ResultRow label="Pay" value={money(result.pay)} />
          <ResultRow label="Overtime pay" value={money(result.overtimePay)} />
          <ResultRow label="Total pay" value={money(result.totalPay)} bold />
          <ResultRow label="Tax" value={money(result.tax)} />
        </View>
      )}
    </ScrollView>
  );
}

// A small reusable piece of UI: one line with a label on the left and a value
// on the right. Using it avoids repeating the same layout code four times.
function ResultRow({ label, value, bold }) {
  return (
    <View style={styles.resultRow}>
      <Text style={[styles.resultLabel, bold && styles.bold]}>{label}</Text>
      <Text style={[styles.resultValue, bold && styles.bold]}>{value}</Text>
    </View>
  );
}

// ---- STYLES ----------------------------------------------------------------
// StyleSheet.create holds all the look-and-feel (spacing, colours, font sizes).
const styles = StyleSheet.create({
  container: { padding: 20, paddingBottom: 40 },
  heading: { fontSize: 22, fontWeight: '700', marginBottom: 16, color: '#1f4e5f' },
  label: { fontSize: 15, fontWeight: '600', marginTop: 12, marginBottom: 6 },
  input: {
    borderWidth: 1,
    borderColor: '#9aa9ae',
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 10,
    fontSize: 16,
    backgroundColor: '#ffffff',
  },
  error: { marginTop: 14, color: '#b00020', fontSize: 14 },
  buttonRow: { flexDirection: 'row', marginTop: 20 },
  button: {
    flex: 1,
    paddingVertical: 12,
    borderRadius: 8,
    alignItems: 'center',
  },
  primary: { backgroundColor: '#1f4e5f', marginRight: 8 },
  secondary: { borderWidth: 1, borderColor: '#1f4e5f', marginLeft: 8 },
  primaryText: { color: '#ffffff', fontSize: 16, fontWeight: '600' },
  secondaryText: { color: '#1f4e5f', fontSize: 16, fontWeight: '600' },
  pressed: { opacity: 0.6 },
  resultBox: {
    marginTop: 24,
    padding: 16,
    borderRadius: 10,
    backgroundColor: '#eaf2f4',
  },
  resultRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 8,
  },
  resultLabel: { fontSize: 16 },
  resultValue: { fontSize: 16 },
  bold: { fontWeight: '700' },
});
