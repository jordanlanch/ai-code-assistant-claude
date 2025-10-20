import Anthropic from '@anthropic-ai/sdk';
import { config } from '../utils/config.js';
import { logger } from '../utils/logger.js';

export class ClaudeClient {
  private client: Anthropic;
  private model: string;
  private maxTokens: number;

  constructor() {
    this.client = new Anthropic({
      apiKey: config.apiKey,
    });
    this.model = config.model;
    this.maxTokens = config.maxTokens;
  }

  /**
   * Send a message to Claude and get a response
   */
  async sendMessage(
    userMessage: string,
    systemPrompt?: string
  ): Promise<string> {
    try {
      logger.info('Sending message to Claude API');

      const message = await this.client.messages.create({
        model: this.model,
        max_tokens: this.maxTokens,
        system: systemPrompt,
        messages: [
          {
            role: 'user',
            content: userMessage,
          },
        ],
      });

      logger.info(`Token usage: ${message.usage.input_tokens} in, ${message.usage.output_tokens} out`);

      const textContent = message.content.find(
        (block) => block.type === 'text'
      );

      if (textContent && textContent.type === 'text') {
        return textContent.text;
      }

      throw new Error('No text content in response');
    } catch (error) {
      if (error instanceof Anthropic.APIError) {
        logger.error(`API Error: ${error.status} - ${error.message}`);
      }
      throw error;
    }
  }

  /**
   * Stream a message from Claude with real-time updates
   */
  async *streamMessage(
    userMessage: string,
    systemPrompt?: string
  ): AsyncGenerator<string> {
    try {
      logger.info('Starting streaming message to Claude API');

      const stream = await this.client.messages.stream({
        model: this.model,
        max_tokens: this.maxTokens,
        system: systemPrompt,
        messages: [
          {
            role: 'user',
            content: userMessage,
          },
        ],
      });

      for await (const chunk of stream) {
        if (
          chunk.type === 'content_block_delta' &&
          chunk.delta.type === 'text_delta'
        ) {
          yield chunk.delta.text;
        }
      }

      const finalMessage = await stream.finalMessage();
      logger.info(
        `Streaming complete. Tokens: ${finalMessage.usage.input_tokens} in, ${finalMessage.usage.output_tokens} out`
      );
    } catch (error) {
      if (error instanceof Anthropic.APIError) {
        logger.error(`API Error: ${error.status} - ${error.message}`);
      }
      throw error;
    }
  }

  /**
   * Analyze code with Claude
   */
  async analyzeCode(code: string): Promise<string> {
    const systemPrompt = `You are an expert code reviewer. Analyze the provided code and give:
1. Code quality assessment
2. Potential bugs or issues
3. Performance optimization suggestions
4. Best practices recommendations
5. Refactoring suggestions`;

    return this.sendMessage(
      `Please analyze this code:\n\n\`\`\`\n${code}\n\`\`\``,
      systemPrompt
    );
  }

  /**
   * Explain code with Claude
   */
  async explainCode(code: string): Promise<string> {
    const systemPrompt = `You are an expert programming teacher. Explain code clearly and thoroughly.`;

    return this.sendMessage(
      `Please explain this code in detail:\n\n\`\`\`\n${code}\n\`\`\``,
      systemPrompt
    );
  }

  /**
   * Generate code with Claude
   */
  async generateCode(description: string, language?: string): Promise<string> {
    const systemPrompt = `You are an expert programmer. Generate clean, well-documented code based on the user's description.`;

    const langStr = language ? ` in ${language}` : '';
    return this.sendMessage(
      `Generate code${langStr} for: ${description}`,
      systemPrompt
    );
  }
}
