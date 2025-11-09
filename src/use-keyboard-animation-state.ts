import {
  useKeyboardHandler,
  useReanimatedKeyboardAnimation,
} from 'react-native-keyboard-controller'
import { useSharedValue } from 'react-native-reanimated'

export function useKeyboardAnimationState() {
  const animation = useSharedValue<{
    state: 'shown' | 'hidden'
    animatingTo: 'shown' | 'hidden' | null
  }>({
    state: 'hidden',
    animatingTo: null,
  })
  const progress = useSharedValue(0)
  const height = useSharedValue(0)

  useKeyboardHandler({
    onStart(e) {
      'worklet'
      progress.value = 0

      if (e.height === 0) {
        // keyboard hiding
        animation.value = {
          state: 'shown',
          animatingTo: 'hidden',
        }
      } else {
        // keyboard showing
        animation.value = {
          state: 'hidden',
          animatingTo: 'shown',
        }
      }
    },
    onInteractive(e) {
      'worklet'
      progress.value = e.progress
    },
    onMove(e) {
      'worklet'
      progress.value = e.progress
      height.value = e.height
    },
    onEnd(e) {
      'worklet'
      progress.value = 1
      if (animation.value.animatingTo) {
        animation.value = {
          state: animation.value.animatingTo,
          animatingTo: null,
        }
      }
    },
  })

  const { height: animHeight } = useReanimatedKeyboardAnimation()

  return {
    progress,
    height: animHeight,
    animation,
  }
}
