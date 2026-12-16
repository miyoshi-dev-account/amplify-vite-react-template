import { defineFunction } from "@aws-amplify/backend";

export const fetchConnectUser = defineFunction({
    name: "fetchConnectUser",
    entry: "./handler.ts",
    // Node.js 22 のサポート終了（2027年4月）に備え、Node.js 24 で動かす
    runtime: 24,
    // Kinesis のイベントを複数件まとめて受け取り、1件ずつ AppSync に問い合わせて処理するため、既定値（3秒）から延長する
    timeoutSeconds: 30
});