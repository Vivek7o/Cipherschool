const OpenAI = require('openai');

const ai = new OpenAI({
  apiKey: process.env.OPENAI_KEY
});

async function getHint(req, res) {
  const question = req.body.question;

  const reply = await ai.chat.completions.create({
    model: 'gpt-4o-mini',
    messages: [
      {
        role: 'user',
        content: `Give only a hint for this SQL question. Do not give solution. ${question}`
      }
    ]
  });

  res.json({ hint: reply.choices[0].message.content });
}

module.exports = getHint;
