import { defineFunction } from '@aws-amplify/backend';

export const updateContactAttributes = defineFunction({
    name: 'updateContactAttributes',
    entry: './handler.ts',
    // Node.js 22 のサポート終了（2027年4月）に備え、Node.js 24 で動かす
    runtime: 24,
    resourceGroupName: 'data',
    environment: {
        CONNECT_INSTANCE_ID: "5c9f7d3e-d54b-4d4c-aec6-ccd7308dc833" // 実際のインスタンスIDを設定してください
    }
});