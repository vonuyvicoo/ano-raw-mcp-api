
// 1. Tool Identity/Contract (Used for registration)
export interface IMCPToolContract {
    readonly name: string;
    readonly title: string;
    readonly description: string;
}

// 2. Tool Data Schema (Used for validation/typing, often from Zod/JSON schema)
export interface IMCPToolSchema<TInput, TOutput> {
    readonly inputSchema: TInput;
    readonly outputSchema: TOutput;
}

// 3. Tool Behavior/Logic (Used for execution)
export interface IMCPToolHandler<TInput, TOutput> {
    execute(input: TInput): Promise<TOutput>;
}

// Helper: Specific input/output types for a concrete tool
export interface IAddNumbersInput {
    a: number;
    b: number;
}
export interface IAddNumbersOutput {
    result: number;
}

// Tool Class Abstract
export abstract class AbstractMCPTool<TInput, TOutput> implements
    IMCPToolContract,
    IMCPToolSchema<TInput, TOutput>,
    IMCPToolHandler<TInput, TOutput> {

    // IMCPToolContract
    public readonly name: string;
    public readonly title: string;
    public readonly description: string;

    // IMCPToolSchema
    public readonly inputSchema: TInput;
    public readonly outputSchema: TOutput;

    constructor(
        name: string,
        title: string,
        description: string,
        inputSchema: TInput,
        outputSchema: TOutput
    ) {
        this.name = name;
        this.title = title;
        this.description = description;
        this.inputSchema = inputSchema;
        this.outputSchema = outputSchema;
    }

    public abstract execute(input: TInput): Promise<TOutput>;
}