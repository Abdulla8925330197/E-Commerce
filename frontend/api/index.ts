const { createRequestHandler } = require("expo-server/adapter/vercel");
const path = require("node:path");
declare const __dirname: string;

module.exports = createRequestHandler({
  build: path.join(__dirname, "../dist/server"),
});
