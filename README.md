# HNG Backend Stage Zero

A TypeScript-based Express backend application built for the HNG Internship Stage Zero project.

## Overview

This project is a Node.js backend server built with Express and TypeScript. It includes utilities for HTTP requests (Axios) and date/time manipulation (Luxon). The application is configured for both development and production environments.

## Prerequisites

Before you begin, ensure you have the following installed on your system:

- **Node.js** (v14 or higher) - [Download here](https://nodejs.org/)
- **npm** (comes with Node.js) or **yarn**
- **Git** (for cloning the repository)

## Installation

### 1. Clone the Repository

```bash
git clone <repository-url>
cd hng-backend-stage-zero
```

### 2. Install Dependencies

Using npm:

```bash
npm install
```

Or using yarn:

```bash
yarn install
```

## Dependencies

### Production Dependencies

|Package|Version|Purpose|
|---|---|---|
|**express**|^5.1.0|Web framework for building the server|
|**axios**|^1.12.2|HTTP client for making API requests|
|**luxon**|^3.7.2|Library for parsing, validating, and formatting dates/times|

### Development Dependencies

|Package|Version|Purpose|
|---|---|---|
|**typescript**|^5.9.3|TypeScript compiler for type-safe JavaScript|
|**@types/express**|^5.0.3|TypeScript type definitions for Express|
|**@types/luxon**|^3.7.1|TypeScript type definitions for Luxon|
|**nodemon**|^3.1.10|Auto-restarts the server during development|
|**ts-node**|^10.9.2|Runs TypeScript files directly without compilation|

## Setup Instructions

### Development Setup

1. After installing dependencies, compile TypeScript to JavaScript:

```bash
npm run build
```

This creates a `dist` folder with compiled JavaScript files.

2. Set up any required environment variables in a `.env` file (if needed by your application).

### Build Configuration

The project uses TypeScript. Ensure your `tsconfig.json` is properly configured in the root directory for both development and production builds.

## Running the Application

### Development Mode

Start the development server with hot-reload enabled using Nodemon:

```bash
npm run dev
```

The server will automatically restart whenever you make changes to files in the `src` directory.

### Production Mode

1. Build the project:

```bash
npm run build
```

2. Start the production server:

```bash
npm start
```

The server will run from the compiled `dist/server.js` file.

## Project Structure

```
hng-backend-stage-zero/
├── src/
|   ├── app.ts             # Where our controller resides
│   └── server.ts          # Main server file
├── dist/                  # Compiled JavaScript (generated after build)
├── node_modules/          # Dependencies (generated after npm install)
├── tsconfig.json          # TypeScript configuration
├── package.json           # Project metadata and scripts
└── README.md              # This file
```

## Available Scripts

|Script|Command|Description|
|---|---|---|
|**dev**|`npm run dev`|Run in development mode with hot-reload|
|**build**|`npm run build`|Compile TypeScript to JavaScript|
|**start**|`npm start`|Run the production server|
|**test**|`npm test`|Run tests (not yet configured)|

## Environment Variables

If your application requires environment variables, create a `.env` file in the root directory and add your configuration. Example:

```
PORT=3000
NODE_ENV=development
```

Load these variables in your `server.ts` using a package like `dotenv`.

## Troubleshooting

**Issue: `nodemon command not found`**

- Solution: Install nodemon globally or use `npx nodemon`

**Issue: `TypeScript compilation errors`**

- Solution: Ensure your `tsconfig.json` is correctly configured and all type definitions are installed

**Issue: Port already in use**

- Solution: Change the port in your `.env` file or kill the process using the current port
