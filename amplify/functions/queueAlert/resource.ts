import { defineFunction } from "@aws-amplify/backend";

export const queueAlert = defineFunction({
    name: "queueAlert",
    entry: "./handler.ts",
    // Node.js 22 のサポート終了（2027年4月）に備え、Node.js 24 で動かす
    runtime: 24,
    // 約1分間（5秒間隔×11回）のループ処理を行うため、既定値（3秒）から延長する
    timeoutSeconds: 60
});