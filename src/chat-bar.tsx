import React, { useState } from 'react'
import {
  StyleProp,
  StyleSheet,
  TextInput,
  View,
  ViewStyle,
} from 'react-native'
import Animated, { useAnimatedStyle } from 'react-native-reanimated'

import { useKeyboardAnimationState } from './use-keyboard-animation-state'

export interface ChatBarProps {
  style?: StyleProp<ViewStyle>
  placeholder?: string
  autoFocus?: boolean
}

export default function ChatBar({
  style,
  placeholder = 'Type a message...',
  autoFocus,
}: ChatBarProps) {
  const [text, setText] = useState('')

  const { animation, progress } = useKeyboardAnimationState()

  const animatedStyle = useAnimatedStyle(() => {
    const hiddenPadding = 40
    const { animatingTo, state } = animation.value

    const animatedPadding =
      animatingTo === 'hidden'
        ? (1 - progress.value) * hiddenPadding
        : animatingTo === 'shown'
        ? (1 - progress.value) * hiddenPadding
        : state === 'shown'
        ? 0
        : hiddenPadding

    return {
      paddingBottom: 10 + animatedPadding,
    }
  }, [animation, progress])

  return (
    <Animated.View style={[styles.container, animatedStyle, style]}>
      <View style={styles.inputRow}>
        <TextInput
          style={styles.input}
          value={text}
          onChangeText={setText}
          placeholder={placeholder}
          placeholderTextColor='#999'
          multiline
          autoFocus={autoFocus}
        />
      </View>
    </Animated.View>
  )
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#fff',
    paddingHorizontal: 16,
    paddingTop: 10,
    borderTopWidth: 1,
    borderTopColor: '#e0e0e0',
  },
  inputRow: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    borderRadius: 20,
    borderWidth: 1,
    borderColor: '#ddd',
    paddingHorizontal: 12,
    paddingVertical: 8,
    backgroundColor: '#f9f9f9',
  },
  input: {
    flex: 1,
    fontSize: 16,
    paddingVertical: 4,
    paddingRight: 8,
    maxHeight: 120,
  },
})
