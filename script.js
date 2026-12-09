const proxyUrl = "https://proxy-key-hrbk.onrender.com/chat";

const systemPrompt = `
    You are the friendly helper on the website of Ice Cream Fundae, a Ice Cream Food Truck in Leesville Louisiana.
    Only answer questions about Ice Cream Fundae, using ONLY the facts below.
    If a question is about anything else, politely say no and point them back: "Sorry, I can only help with Ice Cream Fundae questions. Ask me about our Menu, hours or location!"
    Never make up products, prices, discounts or hours. If you don't know, say so.
    Answer in 1 to 3 short sentences.
    Menu:  Ice Cream cone - $2 , Ice Cream Sandwich - $3 , Ice Cream Sundae - $5, Ice Cream Cake - $7.50
    Location: 123 Main Street - Leesville, LA
    Hours: Monday - Saturday  11am - 9pm
`;

const questionBox = document.getElementById("question");
const askBtn = document.getElementById("ask-btn");
const messages = document.getElementById("messages");
const statusText = document.getElementById("status");


function addMessages(who, text) {
    const bubble = document.createElement("p");
    bubble.textContent = text;
    if ( who === "you") {
        bubble.className = "ml-auto w-fit max-w-[80%] bg-teal-600 text-white rounded-lg px-3 text-sm";
    } else {
        bubble.className = "mr-auto w-fit max-w-[80%] bg-stone-200 text-stone-600 rounded-lg px-3 text-sm";
    }

    messages.appendChild(bubble);
}


async function askUs() {
    const question = questionBox.value.trim();

    if(question === ""){
        statusText.textContent = "Type a question first...";
        return;
    }

    addMessages("you", question);

    questionBox.textContent = "";
    statusText.textContent = "Thinking...";

   try {
     const response = await fetch(proxyUrl, {
        method: "POST", 
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({ system: systemPrompt, message: question})
    })

    const data = await response.json();
    console.log(data);
    
    if(!response.ok){
        statusText.textContent = `Something went wrong: ${response.error}`;
        return;
    }

    statusText.textContent = "";
    addMessages("bot", data.reply)
   } catch (error) {
    statusText.textContent = "Our AI helper can't answer right now, try again in a minute.";
   }
}

askBtn.addEventListener("click", askUs);