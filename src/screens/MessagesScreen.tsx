import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TextInput,
  Image,
  TouchableOpacity,
} from 'react-native';
import ScreenLayout from '../components/ScreenLayout';
import { images } from '../assets';
import { ScreenWrapper } from '../components';

interface Message {
  id: string;
  title: string;
  description: string;
  timestamp: string;
  status: 'online' | 'away' | 'offline';
  date: string;
}

const MessagesScreen: React.FC = () => {
  const messages: Message[] = [
    {
      id: '1',
      title: 'Premium Credit Solutions',
      description:
        'Payment confirmed! Your receipt will arrive in your email shortly.',
      timestamp: '2hr ago',
      status: 'online',
      date: 'Today',
    },
    {
      id: '2',
      title: 'Standard Payment Services',
      description:
        "We got your request. It's under review and you'll be notified once approved.",
      timestamp: '2day ago',
      status: 'away',
      date: 'Today',
    },
    {
      id: '3',
      title: 'Basic Financial Support',
      description:
        'Payment recorded successfully. A confirmation email and SMS are on the way.',
      timestamp: '2day ago',
      status: 'offline',
      date: 'Today',
    },
    {
      id: '4',
      title: 'Nova Finance Group',
      description:
        "Your payment went through! We've sent a confirmation to your email.",
      timestamp: '',
      status: 'online',
      date: '12/10/24',
    },
  ];

  const groupedMessages = messages.reduce((acc, message) => {
    if (!acc[message.date]) {
      acc[message.date] = [];
    }
    acc[message.date].push(message);
    return acc;
  }, {} as Record<string, Message[]>);

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'online':
        return '#34C759';
      case 'away':
        return '#FF9500';
      case 'offline':
        return '#C7C7CC';
      default:
        return '#C7C7CC';
    }
  };

  return (
    <ScreenWrapper
      title="Messages"
      leftIcon={<Image source={images.leftback} />}
      rightIcon={<Image source={images.back} />}
      onLeftPress={() => {}}
      onRightPress={() => {}}
      backgroundColor="#e0e8ff">
    
      <View style={styles.contentWrapper}>
        <ScrollView style={styles.container} showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
          <View style={styles.searchContainer}>
            <TextInput
              style={styles.searchInput}
              placeholder="Search Your messages"
              placeholderTextColor="#8E8E93"
            />
          </View>

          {Object.keys(groupedMessages).map(date => (
            <View key={date}>
              <View style={styles.dateHeader}>
                <Text style={styles.dateText}>{date}</Text>
                {date === 'Today' && (
                  <Text style={styles.dateValue}>12/10/24</Text>
                )}
              </View>

              {groupedMessages[date].map(message => (
                <TouchableOpacity
                  key={message.id}
                  style={styles.messageItem}
                  activeOpacity={0.7}
                >
                  <Image
                    source={images.building}
                    style={styles.avatarPlaceholder}
                  />

                  <View style={styles.messageContent}>
                    <View style={styles.messageHeader}>
                      <Text style={styles.messageTitle}>{message.title}</Text>
                      <View
                        style={[
                          styles.statusDot,
                          { backgroundColor: getStatusColor(message.status) },
                        ]}
                      />
                    </View>

                    <Text style={styles.messageDescription} numberOfLines={2}>
                      {message.description}
                    </Text>

                    {message.timestamp && (
                      <Text style={styles.timestamp}>{message.timestamp}</Text>
                    )}
                  </View>
                </TouchableOpacity>
              ))}
            </View>
          ))}

        </ScrollView>
        
        <TouchableOpacity style={styles.newChatButton} activeOpacity={0.8}>
          <Text style={styles.newChatButtonText}>Start a new chat</Text>
        </TouchableOpacity>
      </View>
    </ScreenWrapper>
  );
};

const styles = StyleSheet.create({
  contentWrapper: {
    flex: 1,
  },
  container: {
    flex: 1,
  },
  scrollContent: {
    paddingBottom: 100,
  },
  navIcon: {
    fontSize: 20,
    color: '#000000',
    fontWeight: '600',
  },
  searchContainer: {
    marginHorizontal: 16,
    marginTop: 16,
    marginBottom: 8,
    borderWidth: 1,
    borderColor: 'rgba(107, 114, 128, 0.1)',
    borderRadius: 30,
    paddingVertical: 12,
    paddingHorizontal: 16,
  },
  searchInput: {
    fontSize: 15,
    color: '#000000',
  },
  searchIcon: {
    position: 'absolute',
    right: 16,
    top: 12,
    fontSize: 18,
  },
  dateHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 12,
  },
  dateText: {
    fontSize: 15,
    fontWeight: '600',
    color: '#000000',
  },
  dateValue: {
    fontSize: 13,
    color: '#8E8E93',
  },
  messageItem: {
    flexDirection: 'row',
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: 'rgba(107, 114, 128, 0.1)',
    marginHorizontal: 16,
    marginBottom: 12,
    padding: 16,
    borderRadius: 16,
  },
  avatarPlaceholder: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: '#E5E5EA',
    marginRight: 12,
  },
  messageContent: {
    flex: 1,
  },
  messageHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 6,
  },
  messageTitle: {
    fontSize: 16,
    fontWeight: '400',
    color: '#000000',
    flex: 1,
  },
  statusDot: {
    width: 10,
    height: 10,
    borderRadius: 5,
    marginLeft: 8,
  },
  messageDescription: {
    fontSize: 14,
    color: '#8E8E93',
    lineHeight: 20,
    marginBottom: 8,
  },
  timestamp: {
    fontSize: 12,
    color: '#8E8E93',
    alignSelf: 'flex-end',
  },
  newChatButton: {
    position: 'absolute',
    bottom: 24,
    left: 16,
    right: 16,
    backgroundColor: '#3B82F6',
    paddingVertical: 16,
    borderRadius: 16,
    alignItems: 'center',
  },
  newChatButtonText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#FFFFFF',
  },
});

export default MessagesScreen;
