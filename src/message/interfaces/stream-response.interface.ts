export interface IAIMessageEvent {
    data: string;
    kind: string; // llm level
    type: "string" | "json"; // http level
}