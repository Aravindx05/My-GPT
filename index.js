import OpenAIApi from "openai";
import {config} from "dotenv";
config();
import readline from "readline";


const openai = new OpenAIApi({
  apiKey: process.env.API_KEY,
});

const userInput = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
});

userInput.prompt();
userInput.on("line", async (input) => {
    const response = await openai.chat.completions.create({
        model: "gpt-4o-mini",
        messages: [{role: "user", content: input}],
      });
    console.log("AI:", response.choices[0].message.content);
    userInput.prompt();
});