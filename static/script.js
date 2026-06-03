const chatbox =
document.getElementById("chatbox");

const input =
document.getElementById("message");

async function sendMessage(){

    const message =
    input.value.trim();

    if(message === ""){
        return;
    }

    chatbox.innerHTML +=
    `
    <div class="user">
        ${message}
    </div>
    `;

    input.value = "";

    chatbox.innerHTML +=
    `
    <div class="bot typing">
        Typing...
    </div>
    `;

    scrollBottom();

    try{

        const response =
        await fetch("/chat",{

            method:"POST",

            headers:{
                "Content-Type":"application/json"
            },

            body:JSON.stringify({
                message:message
            })

        });

        const data =
        await response.json();

        const typing =
        document.querySelector(".typing");

        if(typing){
            typing.remove();
        }

        chatbox.innerHTML +=
        `
        <div class="bot">
            ${data.response}
        </div>
        `;

        saveHistory();

        scrollBottom();

    }
    catch(error){

        const typing =
        document.querySelector(".typing");

        if(typing){
            typing.remove();
        }

        chatbox.innerHTML +=
        `
        <div class="bot">
            Error connecting to server.
        </div>
        `;
    }
}

function saveHistory(){

    localStorage.setItem(
        "chatHistory",
        chatbox.innerHTML
    );
}

function loadHistory(){

    const history =
    localStorage.getItem(
        "chatHistory"
    );

    if(history){

        chatbox.innerHTML =
        history;
    }
}

function newChat(){

    const confirmChat =
    confirm(
        "Start a new chat?"
    );

    if(confirmChat){

        chatbox.innerHTML =
        `
        <div class="bot">
            👋 Hello! Welcome to Gen AI Assistant.
        </div>
        `;

        saveHistory();
    }
}

function clearHistory(){

    const confirmDelete =
    confirm(
        "Delete all chat history?"
    );

    if(confirmDelete){

        localStorage.removeItem(
            "chatHistory"
        );

        chatbox.innerHTML =
        `
        <div class="bot">
            👋 Hello! Welcome to Gen AI Assistant.
        </div>
        `;
    }
}

function scrollBottom(){

    chatbox.scrollTop =
    chatbox.scrollHeight;
}

window.onload = function(){

    loadHistory();

    scrollBottom();
};

input.addEventListener(
    "keypress",
    function(event){

        if(event.key === "Enter"){

            sendMessage();
        }
    }
);