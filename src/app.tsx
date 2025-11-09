import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import React from 'react';
import {
  FlatList,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import {
  KeyboardAvoidingView,
  KeyboardProvider,
} from 'react-native-keyboard-controller';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import ChatBar from './chat-bar';

const Stack = createNativeStackNavigator();

// Generate lots of dummy data
const FLATLIST_DATA = Array.from({ length: 30 }, (_, i) => ({
  id: String(i),
  title: `Message ${i + 1}`,
  content: `This is message content for item ${i + 1}`,
}));

function FeedScreen({ navigation }: any) {
  return (
    <SafeAreaView style={[styles.flex, styles.centered]}>
      <TouchableOpacity
        style={styles.button}
        onPress={() => navigation.navigate('PostModal')}
      >
        <Text style={styles.buttonText}>Open Post Modal</Text>
      </TouchableOpacity>
      <Text style={styles.instructions}>
        Open the modal, focus the text input, swipe from left to right to
        dismiss the screen, then open the modal back up. There will be a large
        yellow area at the bottom of the ScrollView.
      </Text>
    </SafeAreaView>
  );
}

function ModalScreen() {
  const messages = FLATLIST_DATA;

  return (
    <SafeAreaView style={[styles.flex, styles.red]}>
      <KeyboardAvoidingView
        behavior="padding"
        style={[styles.flex, styles.orange]}
      >
        <FlatList
          data={messages}
          style={[styles.flex, styles.yellow]}
          contentContainerStyle={[styles.listContent, styles.green]}
          renderItem={({ item }) => (
            <View style={styles.messageItem}>
              <Text style={styles.messageTitle}>{item.title}</Text>
              <Text style={styles.messageContent}>{item.content}</Text>
            </View>
          )}
          keyExtractor={item => item.id}
        />
        <ChatBar />
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

function RootNavigator() {
  return (
    <Stack.Navigator
      screenOptions={{
        headerShown: false,
      }}
    >
      <Stack.Screen name="Feed" component={FeedScreen} />
      <Stack.Screen name="PostModal" component={ModalScreen} />
    </Stack.Navigator>
  );
}

export default function App() {
  return (
    <GestureHandlerRootView style={styles.flex}>
      <SafeAreaProvider>
        <KeyboardProvider>
          <NavigationContainer>
            <RootNavigator />
          </NavigationContainer>
        </KeyboardProvider>
      </SafeAreaProvider>
    </GestureHandlerRootView>
  );
}

const styles = StyleSheet.create({
  flex: {
    flex: 1,
  },
  centered: {
    justifyContent: 'center',
    alignItems: 'center',
  },
  button: {
    backgroundColor: '#007AFF',
    paddingHorizontal: 32,
    paddingVertical: 16,
    borderRadius: 8,
    marginBottom: 16,
    alignSelf: 'center',
  },
  buttonText: {
    color: 'white',
    fontSize: 18,
    fontWeight: '600',
  },
  instructions: {
    fontSize: 16,
    lineHeight: 20,
    textAlign: 'center',
    color: '#666',
    marginBottom: 24,
    paddingHorizontal: 20,
  },
  listContent: {
    padding: 16,
  },
  red: {
    backgroundColor: 'red',
  },
  orange: {
    backgroundColor: 'orange',
  },
  yellow: {
    backgroundColor: 'yellow',
  },
  green: {
    backgroundColor: 'green',
  },
  messageItem: {
    padding: 16,
    backgroundColor: '#f0f0f0',
    marginBottom: 12,
    borderRadius: 8,
  },
  messageTitle: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 4,
  },
  messageContent: {
    fontSize: 14,
    color: '#666',
  },
});
