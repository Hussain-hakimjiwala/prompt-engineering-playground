const promptTemplates = {

  role: {
    bad: (task) => `Do this: ${task}`,
    good: (task) => `
You are a professional corporate communication assistant working in a Multi-National Company.

Your tasks:
1. Correct spelling and grammar.
2. Rephrase the sentence clearly.
3. Convert it into polite, formal business English.
4. Use common corporate phrasing.

Input: ${task}

Return only the final corrected and professional version.
`
  },

  fewshot: {
    bad: (task) => `${task}`,
    good: (task) => `
Example 1:
Input: hello sir i want refund
Output: Hello Sir, I would like to request a refund.

Example 2:
Input: plz send details fast
Output: Kindly share the details at your earliest convenience.

Now perform the same steps:
1. Correct spelling and grammar
2. Rephrase professionally
3. Maintain polite corporate tone

Input: ${task}
Output:
`
  },

  cot: {
    bad: (task) => `${task}`,
    good: (task) => `
Follow these steps:
1. Identify spelling and grammar mistakes.
2. Understand the intended meaning.
3. Rewrite in clear, professional business English.
4. Ensure polite corporate tone.

Input: ${task}

First think step by step, then provide the final refined sentence.
`
  },

  structured: {
    bad: (task) => `${task}`,
    good: (task) => `
Return the result in the following JSON format:

{
  "original": "",
  "corrected": "",
  "professional_version": ""
}

Rules:
- Correct spelling and grammar.
- Rephrase for clarity.
- Use polite worldwide corporate tone.

Input: ${task}
`
  }

};
