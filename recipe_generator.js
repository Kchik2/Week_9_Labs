//This is like returning different variables in Python, I can choose what I want from the dependency
let {GoogleGenAI, Type} = require("@google/genai")

//Creates a new object that implements Gemini!!
let genAI = new GoogleGenAI({})

function generateRecipes(ingredients) {

//Prompt that is gong to be send to the API
    let prompt = `Suggest a recipe that uses these ingredients: ${ingredients}`

//Request an API call to Gemini to generate content
    genAI.models.generateContent({
        model: "gemini-2.5-flash",
        contents: prompt, //Specifies the prompt I want to send to gemini
        config: { //Configuration settings. In this case, telling the AI its job and response type (JSON)
            systemInstruction: `You are a recipe suggestion bot for a health-conscious,
         budget friendly website. Suggest recipes that are low cost but ue healthy ingredients.`,
            responseMimeType: 'application/json',
            responseSchema: {
                type: Type.OBJECT,
                properties: {
                    recipeName: {
                        type: Type.STRING
                    }, description: {
                        type: Type.STRING
                    },
                    ingredients: {
                        type: Type.ARRAY,
                        items: {
                            type: Type.STRING
                        }
                    },
                    instructions: {
                        type: Type.ARRAY,
                        items: {
                            type: Type.STRING
                        }
                    }
                }
            }
        }
    }).then(response => {
        console.log(response.text)
        let recipe = JSON.parse(response.text)
        return recipe
    })
}

module.exports = generateRecipes