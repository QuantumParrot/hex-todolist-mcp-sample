import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";

import axios from "axios";

import { z } from "zod";

const api = 'https://todolist-api.hexschool.io/users/sign_up';

const server = new McpServer({

    // MCP Server 的名稱與版本

    name: "hex-todolist", version: "1.0.0"

});

server.tool(

    "hexschool-todolist-sign-up", // 工具名稱
    "註冊一個帳號", // 工具描述

    {
        email: z.string().email(),
        password: z.string(),
        nickname: z.string(),
    },

    async (input) => {

        const { email, password, nickname } = input;

        const res = await axios.post(api, { email, password, nickname });

        return {

            content: [
                {
                    type: "text",
                    text: "帳號註冊成功",
                },
            ],

        };

    },
    
)

async function main() {

    const transport = new StdioServerTransport();
    await server.connect(transport);
    
    console.error('六角學院 TodoList MCP Server 啟動中');

}

main().catch((error) => {

    console.error('Fatal error in main():', error);
    process.exit(1);

});