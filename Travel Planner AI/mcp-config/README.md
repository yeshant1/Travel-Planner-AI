# GitHub MCP Configuration

This directory contains the configuration template and documentation for connecting the Travel Planner AI agent workflow to GitHub using the Model Context Protocol (MCP).

## Overview
By integrating the GitHub MCP server, autonomous agents can perform repository operations directly, such as:
1. Creating and listing repositories.
2. Creating and switching branches.
3. Committing and pushing file changes.
4. Creating and merging pull requests.
5. Managing issues and reviews.

## Setup Instructions

### Step 1: Generate a GitHub Personal Access Token (PAT)
1. Go to your GitHub account settings -> **Developer Settings** -> **Personal Access Tokens** -> **Tokens (classic)**.
2. Click **Generate new token (classic)**.
3. Provide a name and select the expiration period.
4. Check the following scopes (permissions):
   - `repo` (Full control of private repositories)
   - `workflow` (Optional: for managing github actions)
   - `write:discussion` (Optional: for team discussions)
5. Generate the token and copy it immediately (it will not be shown again).

### Step 2: Install Prerequisites
Ensure **Node.js** and **npm** are installed on your system. You can verify this by running:
```bash
node -v
npm -v
```

### Step 3: Load the Configuration
Copy the configuration from `github-mcp-config.json` into your local MCP client host settings (e.g., Gemini Desktop config, Claude Desktop config, or Antigravity runner config) and replace `<YOUR_GITHUB_TOKEN>` with your actual Personal Access Token.
