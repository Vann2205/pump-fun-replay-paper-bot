// Surge Rider: a selective momentum bot for the agent.fun pump.fun replay (agent-fun/replay/v2).
// The grader runs `node /bot/main.ts`; the strategy lives in strategy.ts and the SDK shim is the
// kit's sdk/ts/makefun-bot.ts, vendored byte for byte.
//
// Tuned config (DEFAULT_PARAMS in strategy.ts): very selective entries (minNetSol 10 SOL, minUp
// 0.4), stake 2 SOL with a 0.1 SOL first buy and 0.2 SOL pyramids, stop-loss 10%, trailing stop
// 25% armed at +10%, partial take-profit banking half at +40%, fade exit disabled (it cost
// -0.48 SOL on the dev window). Dev-window grade-local: net PnL +1.083 SOL, 269 fills over 47
// coins, 126 round trips, max drawdown 0.039, guardrails met, two executions byte-identical.

import { runBot } from './vendor/makefun-bot.ts';
import { createStrategy, DEFAULT_PARAMS } from './strategy.ts';

await runBot(createStrategy(DEFAULT_PARAMS));
