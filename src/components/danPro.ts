// Pure v3 server reference. Source flag must come from the score, never the viewer's tab.
const next = { A:'B', B:'C', C:'D', D:'E', E:'E' } as const
type Judge = keyof typeof next
export function v3Judge(raw: Judge, pro: boolean, extra: boolean) {
  if (!Object.prototype.hasOwnProperty.call(next,raw) || typeof pro !== 'boolean') throw new Error('Unknown judge or leaderboard')
  const normalizedJudge = pro ? next[raw] : raw
  return { rawJudge:raw, judge:raw, pro, normalizedJudge,
    standardJudgeOK:['C','D','E'].includes(normalizedJudge),
    gokouJudgeOK:normalizedJudge === 'E', gokouLine:extra ? 96 : 95 }
}
