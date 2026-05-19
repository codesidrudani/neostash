import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import React, { useState } from 'react';
import {
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Switch,
  Text,
  TextInput,
  View,
} from 'react-native';
import { Colors } from '../theme/colors';

const SUGGESTED_COLORS = ['#8A2BE2', '#1E90FF', '#FF6347', '#FFD700', '#32CD32', '#FF69B4', '#00CED1', '#FF8C00'];
const SUGGESTED_EMOJIS = ['🎵', '💻', '🍿', '📚', '🏋️', '✈️', '🎨', '🔥'];

export default function CreateMood() {
  const router = useRouter();
  
  const [name, setName] = useState('');
  const [selectedColor, setSelectedColor] = useState(SUGGESTED_COLORS[0]);
  const [selectedEmoji, setSelectedEmoji] = useState(SUGGESTED_EMOJIS[0]);
  const [tagsInput, setTagsInput] = useState('');
  const [aiEnabled, setAiEnabled] = useState(true);

  const handleSave = () => {
    // TODO: Save to Supabase
    router.back();
  };

  return (
    <KeyboardAvoidingView 
      style={styles.container} 
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
    >
      <ScrollView contentContainerStyle={styles.scrollContent} keyboardShouldPersistTaps="handled">
        
        <View style={styles.header}>
          <View style={[styles.previewIcon, { backgroundColor: selectedColor + '20' }]}>
            <Text style={styles.previewEmoji}>{selectedEmoji}</Text>
          </View>
        </View>

        <View style={styles.inputGroup}>
          <Text style={styles.label}>Mood Name</Text>
          <TextInput
            style={styles.input}
            placeholder="e.g. Late Night Vibes"
            placeholderTextColor={Colors.textMuted}
            value={name}
            onChangeText={setName}
            autoFocus
          />
        </View>

        <View style={styles.inputGroup}>
          <Text style={styles.label}>Visual Identity</Text>
          <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.pickerRow}>
            {SUGGESTED_EMOJIS.map(emoji => (
              <Pressable 
                key={emoji} 
                style={[
                  styles.emojiButton, 
                  selectedEmoji === emoji && { backgroundColor: Colors.border }
                ]}
                onPress={() => setSelectedEmoji(emoji)}
              >
                <Text style={styles.emojiText}>{emoji}</Text>
              </Pressable>
            ))}
          </ScrollView>
        </View>

        <View style={styles.inputGroup}>
          <Text style={styles.label}>Accent Color</Text>
          <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.pickerRow}>
            {SUGGESTED_COLORS.map(color => (
              <Pressable 
                key={color} 
                style={[
                  styles.colorButton, 
                  { backgroundColor: color },
                  selectedColor === color && styles.selectedColorButton
                ]}
                onPress={() => setSelectedColor(color)}
              >
                {selectedColor === color && (
                  <Ionicons name="checkmark" size={20} color="#FFF" />
                )}
              </Pressable>
            ))}
          </ScrollView>
        </View>

        <View style={styles.inputGroup}>
          <Text style={styles.label}>Tags (comma separated)</Text>
          <TextInput
            style={styles.input}
            placeholder="e.g. music, chill, focus"
            placeholderTextColor={Colors.textMuted}
            value={tagsInput}
            onChangeText={setTagsInput}
          />
        </View>

        <View style={[styles.inputGroup, styles.switchGroup]}>
          <View style={styles.switchLabelContainer}>
            <Text style={styles.label}>Enable AI Recommendations</Text>
            <Text style={styles.subtext}>Get smart suggestions based on what you add.</Text>
          </View>
          <Switch 
            value={aiEnabled} 
            onValueChange={setAiEnabled}
            trackColor={{ false: Colors.border, true: selectedColor }}
            thumbColor={'#FFF'}
          />
        </View>

      </ScrollView>

      <View style={styles.footer}>
        <Pressable 
          style={[styles.saveButton, { backgroundColor: selectedColor }]}
          onPress={handleSave}
          disabled={!name.trim()}
        >
          <Text style={styles.saveButtonText}>Create Mood</Text>
        </Pressable>
      </View>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  scrollContent: {
    padding: 20,
    paddingBottom: 40,
  },
  header: {
    alignItems: 'center',
    marginBottom: 32,
  },
  previewIcon: {
    width: 80,
    height: 80,
    borderRadius: 24,
    alignItems: 'center',
    justifyContent: 'center',
  },
  previewEmoji: {
    fontSize: 40,
  },
  inputGroup: {
    marginBottom: 24,
  },
  label: {
    color: Colors.text,
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 10,
  },
  subtext: {
    color: Colors.textMuted,
    fontSize: 13,
    marginTop: 4,
  },
  input: {
    backgroundColor: Colors.surface,
    color: Colors.text,
    fontSize: 16,
    padding: 16,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  pickerRow: {
    flexDirection: 'row',
  },
  emojiButton: {
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: Colors.surface,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  emojiText: {
    fontSize: 24,
  },
  colorButton: {
    width: 44,
    height: 44,
    borderRadius: 22,
    marginRight: 16,
    alignItems: 'center',
    justifyContent: 'center',
  },
  selectedColorButton: {
    borderWidth: 3,
    borderColor: Colors.background,
    shadowColor: '#FFF',
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.5,
    shadowRadius: 4,
  },
  switchGroup: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: Colors.surface,
    padding: 16,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  switchLabelContainer: {
    flex: 1,
    paddingRight: 16,
  },
  footer: {
    padding: 20,
    paddingBottom: Platform.OS === 'ios' ? 40 : 20,
    backgroundColor: Colors.background,
    borderTopWidth: 1,
    borderTopColor: Colors.border,
  },
  saveButton: {
    padding: 16,
    borderRadius: 12,
    alignItems: 'center',
  },
  saveButtonText: {
    color: '#FFF',
    fontSize: 16,
    fontWeight: 'bold',
  },
});
