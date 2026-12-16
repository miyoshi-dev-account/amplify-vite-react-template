import { defineFunction } from '@aws-amplify/backend';

export const originAuthorizer = defineFunction({
    name: 'originAuthorizer',
    entry: './handler.ts',
    // Node.js 22 のサポート終了（2027年4月）に備え、Node.js 24 で動かす
    runtime: 24,
    // data スタックから参照されるため同じスタックに配置する（function スタックとの循環参照を避ける）
    resourceGroupName: 'data',
});
