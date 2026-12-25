const path = require("path");
const { withNxMetro } = require("@nx/expo");
const { getDefaultConfig } = require("expo/metro-config");
const { mergeConfig } = require("@expo/metro/metro-config");
const { withUniwindConfig } = require("uniwind/metro");

const defaultConfig = getDefaultConfig(__dirname);
const { assetExts, sourceExts } = defaultConfig.resolver;

const customConfig = {
  cacheVersion: "mobile-customer",
  transformer: {
    babelTransformerPath: require.resolve("react-native-svg-transformer"),
  },
  resolver: {
    assetExts: assetExts.filter((ext) => ext !== "svg"),
    sourceExts: [...sourceExts, "cjs", "mjs", "svg"],
  },
};

const nxConfig = withNxMetro(mergeConfig(defaultConfig, customConfig), {
  debug: false,
  extensions: [],
  watchFolders: [],
});

const finalConfig = withUniwindConfig(nxConfig, {
  cssEntryFile: "./global.css",
  dtsFile: "./src/uniwind-types.d.ts",
});

const workspaceRoot = path.resolve(__dirname, "../../..");
finalConfig.watchFolders = [
  path.join(workspaceRoot, "node_modules"),
  path.join(workspaceRoot, "libs"),
  path.join(workspaceRoot, "packages"),
];

module.exports = finalConfig;
