# Ano Raw PH Project

![NestJS](https://img.shields.io/badge/NestJS-11.0.1-E0234E?style=flat-square&logo=nestjs&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-5.7.3-3178C6?style=flat-square&logo=typescript&logoColor=white)
![Node.js](https://img.shields.io/badge/Node.js-18+-339933?style=flat-square&logo=node.js&logoColor=white)
![Prisma](https://img.shields.io/badge/Prisma-6.18.0-2D3748?style=flat-square&logo=prisma&logoColor=white)
![PostgreSQL](https://img.shields.io/badge/PostgreSQL-Database-4169E1?style=flat-square&logo=postgresql&logoColor=white)
![License](https://img.shields.io/badge/License-MIT-green?style=flat-square)

A NestJS-based API server with Model Context Protocol (MCP) integration, code generation capabilities, and Prisma ORM for database management.

## Overview

This project provides a modern API framework that combines NestJS with MCP tools, enabling AI-powered interactions with database entities. The architecture supports automatic generation of services and MCP resolvers from database schemas, streamlining development and maintaining consistency across the application.

## Features

- **NestJS Framework**: Robust, scalable server-side application architecture
- **Model Context Protocol (MCP)**: AI-native tool interfaces for database operations
- **Prisma ORM**: Type-safe database client with PostgreSQL support
- **Code Generation**: Automated generation of services and MCP tools from database schemas
- **LangChain Integration**: Support for LLM-powered interactions
- **Zod Validation**: Schema validation with auto-generated Zod types from Prisma models

## Tech Stack

- **Runtime**: Node.js with TypeScript
- **Framework**: NestJS 11.x
- **Database**: PostgreSQL with Prisma ORM
- **AI/ML**:
  - @modelcontextprotocol/sdk
  - @nestjs-mcp/server
  - LangChain with OpenAI adapters
- **Validation**: Zod with prisma-zod-generator
- **Testing**: Jest

## Project Structure

```
src/
├── generated/          # Auto-generated services
│   ├── employee.service.ts
│   ├── project.service.ts
│   └── timelog.service.ts
├── mcp/               # MCP implementation
│   ├── interfaces/    # MCP interface definitions
│   ├── tools/         # MCP tool resolvers
│   │   ├── generated/ # Auto-generated MCP resolvers
│   │   └── status/    # Custom MCP tools
│   ├── mcp.module.ts
│   └── mcp.registry.ts
├── llm/               # LLM service integration
├── message/           # Message handling with streaming support
├── prisma/            # Prisma service
└── app.module.ts      # Root application module

prisma/
├── schema.prisma      # Database schema definition
└── generated/         # Generated Prisma client and Zod schemas

openmapper/
└── mapper.ts          # Open schema mapper configuration (in the future, something like this?)
```

## Getting Started

### Prerequisites

- Node.js (v18 or higher)
- PostgreSQL database
- npm or yarn

### Installation

1. Clone the repository and install dependencies:

```bash
npm install
```

2. Set up environment variables:

```bash
cp .env.example .env
# Edit .env and add your DATABASE_URL and other required variables
```

3. Generate Prisma client and run migrations:

```bash
npx prisma generate
npx prisma migrate dev
```

### Running the Application

Development mode with hot-reload:

```bash
npm run start:dev
```

Production mode:

```bash
npm run build
npm run start:prod
```

Debug mode:

```bash
npm run start:debug
```

## Development

### Available Scripts

- `npm run build` - Build the application
- `npm run format` - Format code with Prettier
- `npm run lint` - Lint and fix code with ESLint
- `npm run test` - Run unit tests
- `npm run test:watch` - Run tests in watch mode
- `npm run test:cov` - Generate test coverage report
- `npm run test:e2e` - Run end-to-end tests

### Database Schema

The project uses Prisma to manage database schemas. After modifying `prisma/schema.prisma`:

```bash
# Create a new migration
npx prisma migrate dev --name your_migration_name

# Regenerate Prisma client and Zod schemas
npx prisma generate
```

### MCP Tools

MCP tools are defined in resolver classes using decorators:

```typescript
@Tool({
    name: 'get_employee',
    description: "Gets employee record by ID",
    paramsSchema: {
        employee_id: z.string()
    }
})
async getEmployee(payload: Prisma.EmployeeWhereUniqueInput) {
    // Tool implementation
}
```

## Architecture

### Code Generation Flow

1. **Prisma Schema** - Define database models in `schema.prisma`
2. **Generated Services** - Prisma generates type-safe client and Zod schemas
3. **Business Services** - Auto-generated services in `src/generated/` provide CRUD operations
4. **MCP Resolvers** - Auto-generated resolvers in `src/mcp/tools/generated/` expose AI-accessible tools

### MCP Integration

The MCP (Model Context Protocol) integration allows AI models to interact with the database through well-defined tool interfaces. Each database entity gets corresponding MCP tools for operations like get, list, create, update, and delete.

## Plans

### Open Schema for Database Mapping

Development of an open schema system for generating scripts that map database structures to services and modules:

- **Schema Definition**: Define a flexible mapping schema that describes relationships between database tables and application services
- **Mapper Configuration**: Extend the `openmapper/mapper.ts` to support comprehensive field mappings, transformations, and relationships
- **Code Generation Pipeline**: Create automated scripts to generate:
  - Service layer implementations from schema definitions
  - Module configurations with proper dependency injection
  - Repository patterns for complex data access
- **Validation Layer**: Auto-generate validation schemas and DTOs based on database mappings
- **Documentation Generation**: Automatic API documentation from schema definitions

### Generation of MCP Tools from Mapping

Automated generation of MCP tools based on the open schema mapping system:

- **Dynamic Tool Generation**: Generate MCP resolver classes automatically from database mappings
- **Schema-to-Tool Pipeline**: Transform database schemas into MCP tool definitions with:
  - Appropriate parameter schemas using Zod
  - Descriptive tool names and descriptions
  - Type-safe input/output handling
- **Custom Tool Templates**: Support for custom MCP tool templates based on entity types
- **CRUD Tool Generation**: Automatic generation of standard CRUD operations as MCP tools
- **Relationship Handling**: Generate tools that handle entity relationships and nested operations
- **Tool Registry**: Automatic registration of generated tools in the MCP registry
- **Configuration-Driven**: Support for YAML/JSON configuration files to customize tool generation behavior

## Notes for Maintainers

- Do not use `/messages` endpoint due to conflicts with `@nestjs/mcp-server`
- MCP tool outputs are synchronous
- Message streaming is handled through the provider layer
- Consider decoupling message handling to avoid endpoint conflicts

## License

MIT License
