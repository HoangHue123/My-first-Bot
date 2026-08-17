require("dotenv").config();

const { App } = require("@slack/bolt");

const app = new App({
  token: process.env.SLACK_BOT_TOKEN,
  appToken: process.env.SLACK_APP_TOKEN,
  socketMode: true
});

app.command("/cookies-ping", async ({ command, ack, respond }) => {
  const start = Date.now();
  await ack();
  const latency = Date.now() - start;
  await respond({ text: `Pong!\nLatency: ${latency}ms` });
});

(async () => {
  console.log("Bot token:", process.env.SLACK_BOT_TOKEN ? "loaded" : "MISSING");
  console.log("App token:", process.env.SLACK_APP_TOKEN ? "loaded" : "MISSING");
  await app.start();
  console.log("bot is running!");
})();
console.log("Bot token:", process.env.SLACK_BOT_TOKEN ? "loaded" : "MISSING");
console.log("App token:", process.env.SLACK_APP_TOKEN ? "loaded" : "MISSING");