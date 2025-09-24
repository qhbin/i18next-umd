import resolve from '@rollup/plugin-node-resolve';
import commonjs from '@rollup/plugin-commonjs';
import terser from '@rollup/plugin-terser';
import babel from '@rollup/plugin-babel';
import replace from '@rollup/plugin-replace';
import serve from 'rollup-plugin-serve';
import livereload from 'rollup-plugin-livereload';

const isProduction = process.env.NODE_ENV === 'production';

export default {
  input: './node_modules/i18next/dist/umd/i18next.js',
  output: {
    file: 'dist/i18next.umd.js',
    format: 'umd',
    name: 'i18next',
    sourcemap: true,
    exports: 'auto'
  },
  plugins: [
    replace({
      'process.env.NODE_ENV': JSON.stringify(isProduction ? 'production' : 'development'),
      preventAssignment: true
    }),
    resolve({
      browser: true
    }),
    commonjs(),
    babel({
      babelHelpers: 'runtime',
      presets: [
        ['@babel/preset-env', { targets: { browsers: ['> 0.5% in CN', 'last 2 versions'] } }]
      ],
      plugins: [
        '@babel/plugin-transform-runtime'
      ]
    }),
    // 只在开发模式下启用 serve 和 livereload
    !isProduction && serve({
      port: 3000,
      contentBase: ['dist', '.'],
      open: true,
      openPage: '/index.html'
    }),
    !isProduction && livereload({
      watch: ['dist', 'index.html'],
      verbose: false
    }),
    isProduction && terser()
  ]
};