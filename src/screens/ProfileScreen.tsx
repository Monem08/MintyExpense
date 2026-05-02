import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { MaterialIcons } from '@expo/vector-icons';
import { Colors } from '../theme/colors';

export default function ProfileScreen() {
  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.brand}>Profile</Text>
      </View>
      <View style={styles.center}>
        <View style={styles.avatar}>
          <MaterialIcons name="person" size={36} color={Colors.mint} />
        </View>
        <Text style={styles.title}>Profile coming soon</Text>
        <Text style={styles.sub}>
          Analytics, settings, and preferences will live here.
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.carbon },
  header: {
    paddingHorizontal: 20,
    paddingTop: 50,
    paddingBottom: 8,
  },
  brand: { color: Colors.mint, fontSize: 20, fontWeight: '700' },
  center: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 40,
  },
  avatar: {
    width: 72,
    height: 72,
    borderRadius: 36,
    backgroundColor: Colors.surfaceHigh,
    alignItems: 'center',
    justifyContent: 'center',
  },
  title: {
    color: Colors.onCarbon,
    fontSize: 18,
    fontWeight: '600',
    marginTop: 14,
  },
  sub: {
    color: Colors.textSecondary,
    fontSize: 14,
    textAlign: 'center',
    marginTop: 6,
  },
});
