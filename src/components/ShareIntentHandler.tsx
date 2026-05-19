import { Ionicons } from '@expo/vector-icons';
import { useShareIntent } from 'expo-share-intent';
import React, { useState } from 'react';
import { ActivityIndicator, Modal, Pressable, StyleSheet, Text, View } from 'react-native';
import { Colors } from '../theme/colors';
import { Mood } from '../types';

// Dummy data for now
const DUMMY_MOODS: Mood[] = [
  { id: '1', name: 'DSA Grind', color: '#8A2BE2', icon: '💻', tags: [], ai_enabled: true, created_at: '', updated_at: '' },
  { id: '2', name: 'Late Night Vibes', color: '#1E90FF', icon: '🌙', tags: [], ai_enabled: true, created_at: '', updated_at: '' },
];

export function ShareIntentHandler() {
  const { hasShareIntent, shareIntent, resetShareIntent, error } = useShareIntent();
  const [saving, setSaving] = useState(false);

  if (!hasShareIntent) return null;

  const handleSaveToMood = async (mood: Mood) => {
    setSaving(true);
    // Simulate API delay
    await new Promise(r => setTimeout(r, 1000));
    console.log('Saved', shareIntent.value, 'to Mood', mood.name);
    setSaving(false);
    resetShareIntent();
  };

  const handleAutoCategorize = async () => {
    setSaving(true);
    await new Promise(r => setTimeout(r, 2000));
    setSaving(false);
    resetShareIntent();
  };

  return (
    <Modal visible={hasShareIntent} animationType="slide" transparent>
      <View style={styles.overlay}>
        <View style={styles.sheet}>
          <View style={styles.header}>
            <Text style={styles.title}>Save to NeoStash</Text>
            <Pressable onPress={resetShareIntent} style={styles.closeBtn}>
              <Ionicons name="close" size={24} color={Colors.text} />
            </Pressable>
          </View>

          <View style={styles.previewCard}>
            <Ionicons name="link" size={24} color={Colors.textMuted} />
            <Text style={styles.previewText} numberOfLines={2}>
              {shareIntent.value || 'Shared Content'}
            </Text>
          </View>

          <Text style={styles.sectionTitle}>Select a Mood</Text>

          {saving ? (
            <View style={styles.savingState}>
              <ActivityIndicator size="large" color={Colors.primary} />
              <Text style={styles.savingText}>Saving...</Text>
            </View>
          ) : (
            <View style={styles.moodsList}>
              <Pressable style={styles.autoBtn} onPress={handleAutoCategorize}>
                <Ionicons name="sparkles" size={20} color="#FFF" style={styles.autoIcon} />
                <Text style={styles.autoText}>Let AI Decide</Text>
              </Pressable>

              {DUMMY_MOODS.map(mood => (
                <Pressable 
                  key={mood.id} 
                  style={styles.moodRow}
                  onPress={() => handleSaveToMood(mood)}
                >
                  <View style={[styles.moodIconBg, { backgroundColor: mood.color + '20' }]}>
                    <Text style={styles.moodIcon}>{mood.icon}</Text>
                  </View>
                  <Text style={styles.moodName}>{mood.name}</Text>
                  <Ionicons name="add-circle-outline" size={24} color={mood.color} />
                </Pressable>
              ))}
            </View>
          )}

        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.6)',
    justifyContent: 'flex-end',
  },
  sheet: {
    backgroundColor: Colors.background,
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    padding: 24,
    minHeight: 400,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 24,
  },
  title: {
    fontSize: 20,
    fontWeight: 'bold',
    color: Colors.text,
  },
  closeBtn: {
    padding: 4,
  },
  previewCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.surface,
    padding: 16,
    borderRadius: 12,
    marginBottom: 24,
  },
  previewText: {
    color: Colors.text,
    fontSize: 14,
    marginLeft: 12,
    flex: 1,
  },
  sectionTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: Colors.textMuted,
    marginBottom: 16,
    textTransform: 'uppercase',
  },
  moodsList: {
    gap: 12,
  },
  autoBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#3b82f6', // Blue
    padding: 16,
    borderRadius: 12,
    marginBottom: 8,
  },
  autoIcon: {
    marginRight: 8,
  },
  autoText: {
    color: '#FFF',
    fontSize: 16,
    fontWeight: 'bold',
  },
  moodRow: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.surface,
    padding: 12,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  moodIconBg: {
    width: 40,
    height: 40,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  moodIcon: {
    fontSize: 20,
  },
  moodName: {
    flex: 1,
    color: Colors.text,
    fontSize: 16,
    fontWeight: '500',
  },
  savingState: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 40,
  },
  savingText: {
    color: Colors.text,
    marginTop: 16,
    fontSize: 16,
  },
});
