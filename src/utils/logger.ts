import chalk from 'chalk';
import { config } from './config.js';

type LogLevel = 'info' | 'warn' | 'error' | 'debug';

class Logger {
  private logLevel: LogLevel;

  constructor() {
    this.logLevel = (config.logLevel as LogLevel) || 'info';
  }

  info(message: string): void {
    console.log(chalk.blue('[INFO]'), message);
  }

  warn(message: string): void {
    console.log(chalk.yellow('[WARN]'), message);
  }

  error(message: string): void {
    console.error(chalk.red('[ERROR]'), message);
  }

  debug(message: string): void {
    if (this.logLevel === 'debug') {
      console.log(chalk.gray('[DEBUG]'), message);
    }
  }

  success(message: string): void {
    console.log(chalk.green('[SUCCESS]'), message);
  }
}

export const logger = new Logger();
