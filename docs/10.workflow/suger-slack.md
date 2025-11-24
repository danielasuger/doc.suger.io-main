---
title: Suger Slack
---

Interact with Slack through this node.

## Overview

The Suger Slack workflow node allows you to interact with Slack, enabling operations like sending messages and finding users.

## Parameters

### Resource

Select the type of Slack resource you want to work with:

- **Message**: For sending messages to Slack channels.
- **User**: For user-related operations.

### Message Resource Operations

When **Resource** is set to **Message**, the following parameters are available:

<img src="/img/workflow/suger-slack/message.png" style={{maxWidth:"1000px",width:"100%",display:"inline",margin:"0 auto",boxShadow:"5px 5px 5px #eee"}} />

#### Operation

- **Send**: Sends a message to a Slack channel.

#### Send Message To

- **Channel**: Select where to send the message.

#### Channel

You can specify the channel in two ways:

- **From List**: Select from available Slack channels.
- **Manual Enter**: Manually enter a channel ID.

#### Message Type

Choose the format of your message:

- **Simple Text Message**: A basic text-only message.
- **Blocks**: A rich message format using Slack's Block Kit.
- **AI Generated Blocks**: Use AI to generate Slack blocks dynamically.
- **Attachments**: A legacy message format with attachments.

#### Message Text

Enter the content of your message. This field supports both fixed values and expressions.

#### AI Generated Blocks Parameters

When **Message Type** is set to **AI Generated Blocks**, the following additional parameters are available:

<img src="/img/workflow/suger-slack/ai-generated-blocks.png" style={{maxWidth:"1000px",width:"100%",display:"inline",margin:"0 auto",boxShadow:"5px 5px 5px #eee"}} />

##### LLM Provider

Select the AI provider to use for generating Slack blocks:

- **Anthropic**: Claude AI models.
- **OpenAI**: GPT models.
- **Gemini**: Google's Gemini models.

##### System Prompt

Enter the system prompt that instructs the AI on how to generate Slack Block Kit JSON. This defines the AI's behavior and output format. The default system prompt ensures the AI returns only valid JSON that can be parsed as Slack blocks.

##### User Prompt

Enter a prompt describing how to display the data using Slack blocks. The AI will generate appropriate Slack Block Kit JSON based on the input data and this prompt. For example: "Show Opportunity details with a link to the deal URL: https://console.suger.io/cosellv2/azure/{info.id}"

:::info
By integrating your [OpenAI](../6.integrations/openai.md) / [Gemini](../6.integrations/gemini.md) / [Anthropic](../6.integrations/anthropic.md) account with Suger, you can utilize your own API keys. This allows you to access AI-powered features within Suger at your own cost but without Suger's usage limitations, with billing for API usage handled directly by the LLM provider.
:::

### User Resource Operations

When **Resource** is set to **User**, the following parameters are available:

<img src="/img/workflow/suger-slack/user.png" style={{maxWidth:"1000px",width:"100%",display:"inline",margin:"0 auto",boxShadow:"5px 5px 5px #eee"}} />

#### Operation

- **Find by Email Address**: Looks up a Slack user by their email address.

#### Email Address

Enter the email address of the user you want to find. This field supports both fixed values and expressions.

## Examples

### Sending a Simple Message

1.  Set **Resource** to **Message**.
2.  Set **Operation** to **Send**.
3.  Choose **Channel** as the send destination.
4.  Select a channel using either **From List** or enter it manually.
5.  Set **Message Type** to **Simple Text Message**.
6.  Enter your message in the **Message Text** field.

### Sending an AI-Generated Blocks Message

1.  Set **Resource** to **Message**.
2.  Set **Operation** to **Send**.
3.  Choose **Channel** as the send destination.
4.  Select a channel using either **From List** or enter it manually.
5.  Set **Message Type** to **AI Generated Blocks**.
6.  Choose your preferred **LLM Provider** (Anthropic, OpenAI, or Gemini).
7.  Configure the **System Prompt** to define AI behavior. Example:

    ```markdown
    You are a specialized Slack Block Kit JSON generator. Your output MUST be ONLY valid JSON.

    CRITICAL REQUIREMENTS:

    1. Return ONLY valid JSON that can be parsed by json.Unmarshal
    2. NO explanatory text, NO markdown formatting, NO code blocks
    3. NO code block tags or any other wrapper text
    4. Your entire response must be parseable JSON starting with { and ending with }
    5. Create a complete Slack blocks array, e.g. section, divider, context, etc.

    ONLY return the JSON object. Nothing else.
    ```

8.  Enter your **User Prompt** describing how to display the data. Example:

    ```markdown
    Show Opportunity details with a link to the deal URL: https://console.suger.io/cosellv2/azure/{info.id}
    ```

9.  The AI will automatically generate the appropriate Slack Block Kit JSON based on your input data.

### Finding a User

1.  Set **Resource** to **User**.
2.  Set **Operation** to **Find by Email Address**.
3.  Enter the user's email in the **Email Address** field.
4.  The detailed Slack user info will be passed to the following nodes.
