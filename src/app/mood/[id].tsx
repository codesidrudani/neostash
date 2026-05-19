import { Ionicons } from '@expo/vector-icons';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import React, { useState } from 'react';
import { FlatList, Pressable, SafeAreaView, StyleSheet, Text, View } from 'react-native';
import { Image } from 'expo-image';
import { Colors } from '../../theme/colors';
import { ContentItem, Mood } from '../../types';

// Dummy data
const MOCK_MOOD: Mood = {
  id: '1',
  name: 'DSA Grind',
  color: '#8A2BE2',
  icon: '💻',
  tags: ['coding'],
  ai_enabled: true,
  created_at: new Date().toISOString(),
  updated_at: new Date().toISOString(),
};

const MOCK_CONTENT: ContentItem[] = [
  {
    id: '1',
    mood_id: '1',
    type: 'youtube',
    source: 'manual',
    added_at: new Date().toISOString(),
    payload: {
      url: 'https://youtube.com/watch?v=123',
      title: 'Graph Algorithms Crash Course',
      channelName: 'NeetCode',
      duration: '45:00',
    }
  },
  {
    id: '2',
    mood_id: '1',
    type: 'note',
    source: 'manual',
    added_at: new Date().toISOString(),
    payload: {
      text: 'Remember to practice Topo Sort before Friday.',
    }
  }
];

export default function MoodDetail() {
  const { id } = useLocalSearchParams();
  const router = useRouter();
  const [activeTab, setActiveTab] = useState<'feed' | 'ai'>('feed');

  // In real app, fetch Mood and Content based on ID
  const mood = MOCK_MOOD;

  const renderContentItem = ({ item }: { item: ContentItem }) => {
    if (item.type === 'youtube') {
      // Basic extraction for demo purposes
      const videoId = item.payload.url.split('v=')[1] || 'dQw4w9WgXcQ';
      const thumbnailUrl = `https://img.youtube.com/vi/${videoId}/hqdefault.jpg`;

      return (
        <View style={styles.card}>
          <Image 
            source={thumbnailUrl} 
            style={styles.thumbnailPlaceholder} 
            contentFit="cover"
          />
          <View style={styles.cardOverlay}>
            <Ionicons name="play-circle" size={48} color="rgba(255,255,255,0.9)" />
          </View>
          <View style={styles.cardBody}>
            <Text style={styles.cardTitle}>{item.payload.title}</Text>
            <Text style={styles.cardSub}>{item.payload.channelName} • {item.payload.duration}</Text>
          </View>
        </View>
      );
    }
    
    if (item.type === 'note') {
      return (
        <View style={[styles.card, styles.noteCard]}>
          <Ionicons name="document-text-outline" size={24} color={mood.color} style={styles.cardIcon} />
          <Text style={styles.noteText}>{item.payload.text}</Text>
        </View>
      );
    }

    if (item.type === 'link') {
      return (
        <View style={styles.card}>
          <View style={styles.linkHeader}>
            <Ionicons name="link-outline" size={20} color={mood.color} />
            <Text style={styles.linkDomain}>{item.payload.domain}</Text>
          </View>
          <View style={styles.cardBody}>
            <Text style={styles.cardTitle}>{item.payload.previewTitle}</Text>
          </View>
        </View>
      );
    }

    return null;
  };

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: Colors.background }]}>
      <StatusBar style="light" backgroundColor={mood.color} />
      
      {/* Header */}
      <View style={[styles.header, { backgroundColor: mood.color }]}>
        <View style={styles.headerTop}>
          <Pressable onPress={() => router.back()} style={styles.backBtn}>
            <Ionicons name="chevron-back" size={28} color="#FFF" />
          </Pressable>
          <Pressable style={styles.moreBtn}>
            <Ionicons name="ellipsis-horizontal" size={24} color="#FFF" />
          </Pressable>
        </View>
        
        <View style={styles.headerContent}>
          <Text style={styles.headerEmoji}>{mood.icon}</Text>
          <Text style={styles.headerTitle}>{mood.name}</Text>
          <Text style={styles.headerSub}>{MOCK_CONTENT.length} items</Text>
        </View>

        {/* Tabs */}
        {mood.ai_enabled && (
          <View style={styles.tabsRow}>
            <Pressable 
              style={[styles.tab, activeTab === 'feed' && styles.activeTab]}
              onPress={() => setActiveTab('feed')}
            >
              <Text style={[styles.tabText, activeTab === 'feed' && styles.activeTabText]}>Feed</Text>
            </Pressable>
            <Pressable 
              style={[styles.tab, activeTab === 'ai' && styles.activeTab]}
              onPress={() => setActiveTab('ai')}
            >
              <View style={styles.aiTabContent}>
                <Ionicons name="sparkles" size={14} color={activeTab === 'ai' ? '#FFF' : 'rgba(255,255,255,0.6)'} style={styles.sparkle} />
                <Text style={[styles.tabText, activeTab === 'ai' && styles.activeTabText]}>AI Suggestions</Text>
              </View>
            </Pressable>
          </View>
        )}
      </View>

      {/* Content Feed */}
      {activeTab === 'feed' ? (
        <FlatList
          data={MOCK_CONTENT}
          keyExtractor={item => item.id}
          renderItem={renderContentItem}
          contentContainerStyle={styles.listContent}
          showsVerticalScrollIndicator={false}
        />
      ) : (
        <View style={styles.aiEmptyState}>
          <Ionicons name="sparkles-outline" size={48} color={mood.color} />
          <Text style={styles.aiEmptyTitle}>Discover New Content</Text>
          <Text style={styles.aiEmptySub}>Add more YouTube videos to this Mood to get personalized AI suggestions.</Text>
        </View>
      )}

      {/* FAB */}
      <Pressable style={[styles.fab, { backgroundColor: mood.color }]}>
        <Ionicons name="add" size={32} color="#FFF" />
      </Pressable>

    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    paddingTop: 10,
    borderBottomLeftRadius: 32,
    borderBottomRightRadius: 32,
    marginBottom: 16,
  },
  headerTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
  },
  backBtn: {
    padding: 8,
    marginLeft: -8,
  },
  moreBtn: {
    padding: 8,
  },
  headerContent: {
    alignItems: 'center',
    paddingVertical: 16,
  },
  headerEmoji: {
    fontSize: 56,
    marginBottom: 8,
  },
  headerTitle: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#FFF',
    marginBottom: 4,
  },
  headerSub: {
    fontSize: 14,
    color: 'rgba(255,255,255,0.8)',
  },
  tabsRow: {
    flexDirection: 'row',
    paddingHorizontal: 24,
    marginBottom: 16,
  },
  tab: {
    flex: 1,
    paddingVertical: 12,
    alignItems: 'center',
    borderBottomWidth: 3,
    borderBottomColor: 'transparent',
  },
  activeTab: {
    borderBottomColor: '#FFF',
  },
  tabText: {
    fontSize: 16,
    color: 'rgba(255,255,255,0.6)',
    fontWeight: '600',
  },
  activeTabText: {
    color: '#FFF',
  },
  aiTabContent: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  sparkle: {
    marginRight: 6,
  },
  listContent: {
    padding: 16,
    paddingBottom: 100,
  },
  card: {
    backgroundColor: Colors.surface,
    borderRadius: 16,
    overflow: 'hidden',
    marginBottom: 16,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  thumbnailPlaceholder: {
    height: 160,
    backgroundColor: Colors.border,
  },
  cardOverlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    height: 160,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'rgba(0,0,0,0.3)',
  },
  cardBody: {
    padding: 16,
  },
  cardTitle: {
    color: Colors.text,
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 4,
  },
  cardSub: {
    color: Colors.textMuted,
    fontSize: 13,
  },
  noteCard: {
    flexDirection: 'row',
    padding: 16,
    alignItems: 'flex-start',
  },
  cardIcon: {
    marginRight: 12,
    marginTop: 2,
  },
  linkHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
    paddingBottom: 0,
  },
  linkDomain: {
    color: Colors.textMuted,
    fontSize: 14,
    marginLeft: 8,
  },
  noteText: {
    flex: 1,
    color: Colors.text,
    fontSize: 15,
    lineHeight: 22,
  },
  fab: {
    position: 'absolute',
    bottom: 32,
    right: 24,
    width: 64,
    height: 64,
    borderRadius: 32,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 8,
  },
  aiEmptyState: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 32,
  },
  aiEmptyTitle: {
    color: Colors.text,
    fontSize: 20,
    fontWeight: 'bold',
    marginTop: 16,
    marginBottom: 8,
  },
  aiEmptySub: {
    color: Colors.textMuted,
    fontSize: 15,
    textAlign: 'center',
    lineHeight: 22,
  },
});
