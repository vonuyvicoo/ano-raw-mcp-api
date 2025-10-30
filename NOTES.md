For future maintainers:
- Do not use /messages endpoint due to conflicts with @nestjs/mcp-server
- We should probably decouple this to avoid this.
- We should probably use a generic wrapper for the LLM call

Some notes:
- MCP tool outputs are synchronous
- Message streaming will be done through provider