# EnrichedTextInput accessibility on iOS

Compare the iOS accessibility role and value of two multiline inputs on the same screen. The default install uses react-native-enriched-html 1.3.0 without modifications.

## Reproduce

1. On macOS with Xcode, CocoaPods and Node.js installed, run `npm ci` and `npm run ios`. Use a native build because Expo Go does not include this module.
2. Tap the upper field and type `Hello`. Tap the lower field and type `World`.
3. In Xcode Accessibility Inspector, inspect each field. Compare the role and value of `enriched-input` and `core-input`. Both fields should expose editable text and the entered value.

## Try the workaround

Run `git apply accessibility.patch` and rebuild with `npm run ios`. Repeat the same steps. The patch forwards the wrapper's accessibility element to its UITextView. A JavaScript reload alone will not pick up the native change.

To revert, run `git apply -R accessibility.patch` and rebuild.
