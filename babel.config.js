module.exports = function (api) {
  const isTest = api.env('test');
  api.cache(!isTest);
  return {
    presets: ['expo/node_modules/babel-preset-expo'],
  };
};
