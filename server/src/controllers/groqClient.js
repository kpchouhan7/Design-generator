import fs from 'fs';
import fetch from 'node-fetch';

const apiKey = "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";

export async function getModifiedJson(inputJson, validSchemas) {
  console.log("Entered groqclient");

  const prompt = `
This is the input JSON: ${JSON.stringify(inputJson)}.
This JSON contains some components that do not follow the expected schema.
Here is the expected component schema: ${JSON.stringify(validSchemas)}.

Instructions:
1. Compare the input JSON and the component schema and strictly follow the component schema.
2. Modify the components in the input JSON as expected.
3. Do not create new components or delete components.
4. Only change the data and design properties if they don't match with the expected schema.
5. Do not modify anything other than design and data properties in the input JSON.
6. Return ONLY the corrected JSON — no markdown, no extra explanation, no quotes around JSON.
7. If values in data/design are missing, infer and fill them contextually.
`;

  const body = {
    model: "llama-3.3-70b-versatile",
    messages: [
      {
        role: "user",
        content: prompt
      }
    ]
  };

  const response = await fetch('https://api.groq.com/openai/v1/chat/completions', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${apiKey}`
    },
    body: JSON.stringify(body)
  });

  // ✅ Don't assume JSON here — get raw text first
  const textResponse = await response.text();
  console.log("Response",textResponse)

  // ✅ Then try to extract the JSON manually
  let content;
  try {
    const parsed = JSON.parse(textResponse);
    content = parsed.choices?.[0]?.message?.content?.trim();
  } catch (e) {
    throw new Error("Failed to parse Groq API response as JSON");
  }

  if (!content) throw new Error("Empty content in LLM response");

  // ✅ Clean any backticks or markdown
  const cleaned = content.replace(/^```json/, '').replace(/^```/, '').replace(/```$/, '').trim();

  // ✅ Parse JSON output from LLM
  let jsonResponse;
  try {
    jsonResponse = JSON.parse(cleaned);
  } catch (err) {
    console.error("Failed to parse JSON from model output:", cleaned);
    throw new Error("LLM did not return valid JSON");
  }

  fs.writeFileSync('response.json', JSON.stringify(jsonResponse, null, 2));
  return jsonResponse;
}
