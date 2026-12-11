# Ice Cream Fundae

A one page website for a Ice Cream food truck in Leesville, LA with a AI helper that answers questions about the food truck.

- Live Site: [Ice Cream Fundae](https://joshm119.github.io/level2-capstone/)
- Repo: [github.com/JoshM119/level2-capstone](https://github.com/JoshM119/level2-capstone)

## How the chatbot works

1. User asks the chatbot a question and clicks **Ask Us**.
2. `script.js` sends the question and system prompt to the proxy-key server on Render.
3. *proxy-key* adds my gemini key and asks gemini
4. Answer comes back and shows up in message bubble.

>My API key is not in my repo. Lives only on render

## System Prompt

- Only answers questions about Ice Cream Fundae
- Only Uses facts I gave it, never makes anything help
- If asked a question unrelated to Ice Cream Fundae will politely say no.

## Challenges

1. Challenge A: Products from data
    - Cards are made with JavaScript.
    - Made using `showProducts(list){..}` function 
2. Challenge H: Quick Questions
    - Try asking button for chatbot
    - Event listeners at bottom of `script.js`

    