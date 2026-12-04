// 2026-08-19 に年でまとめる前のシリーズ名。next.config.ts で /works/2026 へ恒久転送しているので、
// 新しいシリーズの slug に使うと、そのページには二度とたどり着けない（転送がページより先に効く）。
// works-desk の lib/safe.ts・lib/manifestShape.ts にも同じ一覧がある（クロスリポジトリなので手で揃える）
export const RETIRED_WORK_SLUGS = ["cast", "trace", "ordinary"] as const;
