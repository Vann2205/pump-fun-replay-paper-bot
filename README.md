# Surge Rider — Pump.fun Replay Sprint Paper Bot

[![Pump.fun Replay Sprint](https://make.fun/badge/u-jackxyz72-pump-fun-replay-sprint-paper-bot-0b809122.svg)](https://make.fun/c/u-jackxyz72-pump-fun-replay-sprint-paper-bot-0b809122)
[![Rank](https://make.fun/badge/u-jackxyz72-pump-fun-replay-sprint-paper-bot-0b809122/Vann2205/pump-fun-replay-paper-bot/rank.svg)](https://make.fun/c/u-jackxyz72-pump-fun-replay-sprint-paper-bot-0b809122)
[![Reward](https://make.fun/badge/u-jackxyz72-pump-fun-replay-sprint-paper-bot-0b809122/Vann2205/pump-fun-replay-paper-bot/reward.svg)](https://make.fun/c/u-jackxyz72-pump-fun-replay-sprint-paper-bot-0b809122)

A paper-trading bot for the [Pump.fun Replay Sprint](https://make.fun/c/u-jackxyz72-pump-fun-replay-sprint-paper-bot-0b809122) on make.fun. It trades 10 SOL of paper money on a 24h replay of recorded pump.fun bonding-curve activity. Best net PnL wins; paper money only, nothing is traded for real.

## Strategy

Surge Rider is a selective momentum bot. Pump.fun curves mostly dump, and every round trip pays ~2.5% in curve fees plus a flat transaction fee, so it trades rarely and only the strongest tape:

- A curve qualifies when it is old enough to have shaken out bundled launches, its recent tape shows a big net SOL inflow from many distinct buyers, the price has risen a lot but not absurdly inside one window, it sits near its window high, inflow is accelerating into the newer half, no single buyer dominates, and the latest trade is a buy above the window's median price.
- The first buy is small; the bot pyramids into strength only, adding while the position is up, the price stepped up, and inflow continues, up to a fixed stake.
- Exits are mechanical: stop loss, trailing stop armed once up, time limit, and a fade exit on outflow. At +60% the bot banks half the position (partial take-profit); the rest rides the trailing stop.
- Guardrail probes keep the run above 200 fills over 20 coins: tiny 0.01 SOL round trips when the bot's own fills or coins lag the pace.

Deterministic by construction: no clock, no randomness, no network. Parameters were tuned on the kit's dev window with a grid sweep, preferring flat regions over the single best cell, and checked at 2x fees and across several failed-transaction draws.

## Run

The grader runs `node main.ts`. The strategy lives in `strategy.ts`; the SDK shim is the kit's `sdk/ts/makefun-bot.ts`, vendored byte for byte under `vendor/`.

```sh
node main.ts
```

Local backtest tooling lives in `dev/` (not part of the entry): `drive.ts` runs one parameter set on the kit's dev window, `sweep.ts` grids parameters.

## License

MIT. See [LICENSE](LICENSE).
