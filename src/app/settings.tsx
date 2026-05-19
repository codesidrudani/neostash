import { Ionicons } from '@expo/vector-icons';
import React from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { Colors } from '../theme/colors';

export default function Settings() {
  const SettingRow = ({ icon, title, value, isDestructive = false }: { icon: string; title: string; value?: string; isDestructive?: boolean }) => (
    <Pressable style={styles.settingRow}>
      <View style={[styles.iconContainer, isDestructive && { backgroundColor: Colors.accent + '20' }]}>
        <Ionicons name={icon as any} size={20} color={isDestructive ? Colors.accent : Colors.text} />
      </View>
      <Text style={[styles.settingTitle, isDestructive && { color: Colors.accent }]}>{title}</Text>
      {value ? (
        <Text style={styles.settingValue}>{value}</Text>
      ) : (
        <Ionicons name="chevron-forward" size={20} color={Colors.textMuted} />
      )}
    </Pressable>
  );

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Account</Text>
        <View style={styles.card}>
          <SettingRow icon="person-outline" title="Profile" />
          <View style={styles.divider} />
          <SettingRow icon="cloud-upload-outline" title="Sync Status" value="Synced Just Now" />
        </View>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Preferences</Text>
        <View style={styles.card}>
          <SettingRow icon="color-palette-outline" title="Appearance" value="Dark Mode" />
          <View style={styles.divider} />
          <SettingRow icon="notifications-outline" title="Notifications" />
          <View style={styles.divider} />
          <SettingRow icon="sparkles-outline" title="AI Recommendations" value="Enabled" />
        </View>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Data</Text>
        <View style={styles.card}>
          <SettingRow icon="download-outline" title="Export Data" />
          <View style={styles.divider} />
          <SettingRow icon="trash-outline" title="Delete Account" isDestructive={true} />
        </View>
      </View>

    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  content: {
    padding: 16,
  },
  section: {
    marginBottom: 24,
  },
  sectionTitle: {
    color: Colors.textMuted,
    fontSize: 14,
    fontWeight: '600',
    marginBottom: 8,
    marginLeft: 12,
    textTransform: 'uppercase',
  },
  card: {
    backgroundColor: Colors.surface,
    borderRadius: 16,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: Colors.border,
  },
  settingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
  },
  iconContainer: {
    width: 32,
    height: 32,
    borderRadius: 8,
    backgroundColor: Colors.background,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  settingTitle: {
    flex: 1,
    color: Colors.text,
    fontSize: 16,
  },
  settingValue: {
    color: Colors.textMuted,
    fontSize: 15,
  },
  divider: {
    height: 1,
    backgroundColor: Colors.border,
    marginLeft: 60, // Align with text
  },
});
