let { GoogleGenAI} = require("@google/genai")

let genAI = new GoogleGenAI({})

genAI.models.generateContent({
    model: "gemini-2.5-flash",
    contents: "What can I do to be a super star?"
    }
).then(response => {
    console.log(response.text)
})

