const { NxAppWebpackPlugin } = require('@nx/webpack/app-plugin');
const { join } = require('path');
const webpack = require('webpack');

const optionalNestLazyImports = new Set([
  'class-validator',
  'class-transformer',
  'class-transformer/storage',
  'class-transformer/cjs/storage',
  '@fastify/static',
  '@nestjs/microservices',
  '@nestjs/microservices/microservices-module.js',
  '@nestjs/websockets/socket-module.js',
]);

module.exports = {
  ignoreWarnings: [/Failed to parse source map/],
  output: {
    path: join(__dirname, 'dist'),
    clean: true,
    ...(process.env.NODE_ENV !== 'production' && {
      devtoolModuleFilenameTemplate: '[absolute-resource-path]',
    }),
  },
  resolve: {
    conditionNames: ['@furva/source', 'import', 'require', 'node', 'default'],
    extensionAlias: {
      '.js': ['.ts', '.js'],
    },
  },
  plugins: [
    new webpack.IgnorePlugin({
      checkResource(resource) {
        if (optionalNestLazyImports.has(resource)) {
          try {
            require.resolve(resource);
          } catch {
            return true;
          }
        }
        return false;
      },
    }),
    new NxAppWebpackPlugin({
      target: 'node',
      compiler: 'tsc',
      main: './src/main.ts',
      tsConfig: './tsconfig.app.json',
      assets: ['./src/assets'],
      optimization: process.env.NODE_ENV === 'production',
      outputHashing: 'none',
      generatePackageJson: false,
      sourceMap: process.env.NODE_ENV !== 'production',
    }),
    {
      apply(compiler) {
        if (compiler.options.optimization) {
          compiler.options.optimization.concatenateModules = false;
        }
        compiler.hooks.thisCompilation.tap('EmitCommonJsPackageJson', (compilation) => {
          compilation.hooks.processAssets.tap(
            {
              name: 'EmitCommonJsPackageJson',
              stage: webpack.Compilation.PROCESS_ASSETS_STAGE_ADDITIONAL,
            },
            () => {
              compilation.emitAsset(
                'package.json',
                new webpack.sources.RawSource('{\n  "type": "commonjs"\n}\n'),
              );
            },
          );
        });
      },
    },
  ],
};
