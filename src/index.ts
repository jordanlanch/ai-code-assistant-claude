#!/usr/bin/env node

import { Command } from 'commander';
import { ClaudeClient } from './api/claude.js';
import { logger } from './utils/logger.js';
import chalk from 'chalk';
import * as fs from 'fs/promises';

const program = new Command();
const claude = new ClaudeClient();

program
  .name('ai-code-assistant')
  .description('AI-powered code assistant using Claude API')
  .version('1.0.0');

program
  .command('analyze')
  .description('Analyze code for quality, bugs, and improvements')
  .argument('<file>', 'Path to the code file to analyze')
  .action(async (file: string) => {
    try {
      logger.info(`Analyzing ${file}...`);
      const code = await fs.readFile(file, 'utf-8');
      const analysis = await claude.analyzeCode(code);
      console.log('\n' + chalk.cyan('='.repeat(50)));
      console.log(chalk.bold.cyan('Code Analysis:'));
      console.log(chalk.cyan('='.repeat(50)) + '\n');
      console.log(analysis);
    } catch (error) {
      logger.error(`Failed to analyze file: ${error}`);
      process.exit(1);
    }
  });

program
  .command('explain')
  .description('Explain what the code does')
  .argument('<file>', 'Path to the code file to explain')
  .action(async (file: string) => {
    try {
      logger.info(`Explaining ${file}...`);
      const code = await fs.readFile(file, 'utf-8');
      const explanation = await claude.explainCode(code);
      console.log('\n' + chalk.green('='.repeat(50)));
      console.log(chalk.bold.green('Code Explanation:'));
      console.log(chalk.green('='.repeat(50)) + '\n');
      console.log(explanation);
    } catch (error) {
      logger.error(`Failed to explain file: ${error}`);
      process.exit(1);
    }
  });

program
  .command('generate')
  .description('Generate code from a description')
  .argument('<description>', 'Description of what code to generate')
  .option('-l, --language <language>', 'Programming language')
  .action(async (description: string, options: { language?: string }) => {
    try {
      logger.info('Generating code...');
      const code = await claude.generateCode(description, options.language);
      console.log('\n' + chalk.magenta('='.repeat(50)));
      console.log(chalk.bold.magenta('Generated Code:'));
      console.log(chalk.magenta('='.repeat(50)) + '\n');
      console.log(code);
    } catch (error) {
      logger.error(`Failed to generate code: ${error}`);
      process.exit(1);
    }
  });

program
  .command('chat')
  .description('Interactive chat with Claude about code')
  .argument('<message>', 'Your message to Claude')
  .option('-s, --stream', 'Stream the response in real-time')
  .action(async (message: string, options: { stream?: boolean }) => {
    try {
      if (options.stream) {
        logger.info('Starting streaming chat...');
        console.log('\n' + chalk.yellow('Claude: '));
        for await (const chunk of claude.streamMessage(message)) {
          process.stdout.write(chunk);
        }
        console.log('\n');
      } else {
        logger.info('Sending message...');
        const response = await claude.sendMessage(message);
        console.log('\n' + chalk.yellow('Claude: ') + response + '\n');
      }
    } catch (error) {
      logger.error(`Chat failed: ${error}`);
      process.exit(1);
    }
  });

program.parse();
