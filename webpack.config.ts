const path = require('path')
const webpack = require('webpack')
const MonacoWebpackPlugin = require('monaco-editor-webpack-plugin')

module.exports = {
  entry: './src/index.ts',
  module: {
    rules: [
      { test: /\.(tsx?|d\.ts)$/, exclude: /node_modules/, use: 'ts-loader' },
      { test: /\.css$/, use: ['style-loader', 'css-loader'] },
      { test: /\.scss$/, use: ['style-loader', 'css-loader', 'sass-loader'] },
      { test: /\.png$/, use: [{ loader: 'file-loader', options: { publicPath: 'dist/' } }] }
    ]
  },
  resolve: {
    extensions: ['.ts', '.tsx', '.js', '.scss']
  },
  output: {
    path: path.resolve(__dirname, 'dist'),
    filename: 'bundle.min.js'
  },
  plugins: [
    new MonacoWebpackPlugin({ languages: [] })
  ]
}
