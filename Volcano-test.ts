import { agent, llmLlama, mcp } from "volcano-sdk";


const llm = llmLlama ({
    //apiKey: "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",
    baseURL: "http://127.0.0.1:11434",
    model: "llama3.2",
});

const new_test = mcp("http://127.0.0.1:3001/sse")

const llm_results = await agent({ llm })
    .then({
        prompt: "What is your name?. Then, can you add 5 + 7?",
        mcps: [new_test]
    })
    .then({
        prompt: "Now, multiply 5 * 5. After, take the square root of the answer and show me the result"
    })
    .run();

console.log(llm_results[0].toolCalls);
console.log(llm_results[1].llmOutput);  
//It turns out that my code works, but console.log(llm_results[1].llmOutput); causes the promise rejection even though in theory, it should work. 
