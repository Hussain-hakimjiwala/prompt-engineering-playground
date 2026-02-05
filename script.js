async function callOpenAI(prompt, apiKey) {
  try {
    const response = await fetch("https://openrouter.ai/api/v1/chat/completions", {
      method: "POST",
      headers: {
        "Authorization": `Bearer ${apiKey}`,
        "Content-Type": "application/json",
        "HTTP-Referer": window.location.origin,
        "X-Title": "Prompt Engineering Playground"
      },
      body: JSON.stringify({
        model: "openai/gpt-3.5-turbo",
        messages: [
          {
            role: "system",
            content:
              "You are a professional corporate assistant working in a Dubai-based company. Use formal business English and polite tone."
          },
          {
            role: "user",
            content: prompt
          }
        ],
        temperature: 0.7
      })
    });

    const data = await response.json();

    if (!data.choices || data.choices.length === 0) {
      throw new Error("No response from AI. Check API key or credits.");
    }

    return data.choices[0].message.content;

  } catch (error) {
    return "Error: " + error.message;
  }
}

document.getElementById("generateBtn").addEventListener("click", async () => {
  const task = document.getElementById("taskInput").value;
  const type = document.getElementById("promptType").value;
  const apiKey = document.getElementById("apiKeyInput").value.trim();

  if (!apiKey) {
    alert("Please enter your API key.");
    return;
  }

  if (!task.trim()) {
    alert("Please enter a task.");
    return;
  }

  const bad = promptTemplates[type].bad(task);
  const good = promptTemplates[type].good(task);

  document.getElementById("badPrompt").textContent = bad;
  document.getElementById("goodPrompt").textContent = good;
  document.getElementById("aiResponse").textContent = "Generating...";
  document.getElementById("explanation").textContent = "Analyzing prompt quality...";

  const aiOutput = await callOpenAI(good, apiKey);

  document.getElementById("aiResponse").textContent = aiOutput;
  let explanationText = "";

if (type === "role") {
  explanationText =
    "This prompt assigns a clear professional role to the AI and defines tone and responsibilities. Role-based prompts reduce ambiguity and guide the model to behave like a domain expert.";
}
else if (type === "fewshot") {
  explanationText =
    "This prompt uses examples to demonstrate the expected input-output behavior. Few-shot prompting helps the model learn the desired pattern before handling the actual task.";
}
else if (type === "cot") {
  explanationText =
    "This prompt instructs the model to think step-by-step before answering. Chain-of-thought prompting improves reasoning and output quality for complex tasks.";
}
else if (type === "structured") {
  explanationText =
    "This prompt enforces a fixed output format. Structured prompting ensures consistency and makes AI outputs easier to parse and integrate into systems.";
}

document.getElementById("explanation").textContent = explanationText;

});
