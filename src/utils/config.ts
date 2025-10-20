import dotenv from 'dotenv';

dotenv.config();

export interface Config {
  apiKey: string;
  model: string;
  maxTokens: number;
  logLevel: string;
}

function getConfig(): Config {
  const apiKey = process.env.ANTHROPIC_API_KEY;

  if (!apiKey) {
    throw new Error('ANTHROPIC_API_KEY environment variable is required');
  }

  return {
    apiKey,
    model: process.env.MODEL || 'claude-sonnet-4-5-20250929',
    maxTokens: parseInt(process.env.MAX_TOKENS || '4096', 10),
    logLevel: process.env.LOG_LEVEL || 'info',
  };
}

export const config = getConfig();
