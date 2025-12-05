// const { getDefaultConfig } = require('expo/metro-config');

// const config = getDefaultConfig(__dirname, {
//   isCSSEnabled: true,
// });

// // NativeWind and SVG transformer
// config.transformer = {
//   ...config.transformer,
//   unstable_allowRequireContext: true,
//   babelTransformerPath: require.resolve('react-native-svg-transformer'),
// };

// // Asset extensions
// config.resolver.assetExts = config.resolver.assetExts.filter(ext => ext !== 'svg');
// config.resolver.assetExts = [...config.resolver.assetExts, 'db', 'sqlite', 'png', 'jpg'];
// config.resolver.sourceExts = [...config.resolver.sourceExts, 'mjs', 'js', 'ts', 'tsx', 'json', 'svg'];

// module.exports = config;

const { getDefaultConfig } = require("expo/metro-config");
const { withNativeWind } = require('nativewind/metro');
 
const config = getDefaultConfig(__dirname)
 
module.exports = withNativeWind(config, { input: './globals.css' })