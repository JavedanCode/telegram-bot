import "dotenv/config";
import { Telegraf, Markup } from "telegraf";

import { questionnaire } from "./questionnaire.js";

const bot = new Telegraf(process.env.TELEGRAM_BOT_TOKEN);

const userSessions = new Map();

function createSession() {
  return {
    currentQuestionIndex: 0,
    answers: {},
    waitingForText: false,
    pendingQuestionId: null,
  };
}

function getCurrentQuestion(session) {
  return questionnaire[session.currentQuestionIndex];
}

async function askCurrentQuestion(ctx, session) {
  const question = getCurrentQuestion(session);

  if (!question) {
    return finishQuestionnaire(ctx, session);
  }

  const buttons = question.options.map((option) =>
    Markup.button.callback(option.label, `answer:${question.id}:${option.id}`),
  );

  return ctx.reply(
    question.text,
    Markup.inlineKeyboard(buttons, {
      columns: 2,
    }),
  );
}

async function finishQuestionnaire(ctx, session) {
  const results = formatResults(session);

  await bot.telegram.sendMessage(process.env.ADMIN_CHAT_ID, results);

  userSessions.delete(ctx.from.id);

  return ctx.reply("Thank you! Your answers have been submitted.");
}

function formatResults(session) {
  const lines = questionnaire.map((question, index) => {
    const answer = session.answers[question.id];

    return `${index + 1}. ${question.text}\n${answer ?? "No answer"}`;
  });

  return `
📋 NEW QUESTIONNAIRE

━━━━━━━━━━━━━━━━━━

${lines.join("\n\n")}

━━━━━━━━━━━━━━━━━━
`;
}

bot.start(async (ctx) => {
  const session = createSession();

  userSessions.set(ctx.from.id, session);

  await ctx.reply("Welcome! Let's get started.");

  await askCurrentQuestion(ctx, session);
});

bot.on("callback_query", async (ctx) => {
  const userId = ctx.from.id;
  const session = userSessions.get(userId);

  await ctx.answerCbQuery();

  if (!session) {
    return ctx.reply("Please start the questionnaire with /start.");
  }

  const callbackData = ctx.callbackQuery.data;

  const [type, questionId, optionId] = callbackData.split(":");

  if (type !== "answer") {
    return;
  }

  const question = questionnaire.find((question) => question.id === questionId);

  if (!question) {
    return;
  }

  const option = question.options.find((option) => option.id === optionId);

  if (!option) {
    return;
  }

  if (option.requiresText) {
    session.waitingForText = true;
    session.pendingQuestionId = question.id;

    return ctx.reply(`Please provide your answer for:\n\n${question.text}`);
  }

  session.answers[question.id] = option.label;

  session.currentQuestionIndex += 1;

  return askCurrentQuestion(ctx, session);
});

bot.on("text", async (ctx) => {
  const userId = ctx.from.id;
  const session = userSessions.get(userId);

  if (!session) {
    return;
  }

  if (!session.waitingForText) {
    return;
  }

  const questionId = session.pendingQuestionId;

  session.answers[questionId] = ctx.message.text;

  session.waitingForText = false;
  session.pendingQuestionId = null;
  session.currentQuestionIndex += 1;

  await askCurrentQuestion(ctx, session);
});

bot.launch();

console.log("Bot is running...");
