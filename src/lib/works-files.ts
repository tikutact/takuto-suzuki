import { readdirSync, statSync } from "fs";
import path from "path";
import type { Series } from "./works";

// works.json の写真・表紙のパスが public/ に「ファイルとして」実在するかを、フォルダ名・ファイル名の
// 大文字小文字まで確かめる（Mac は大文字小文字を区別しないので手元では表示され、Vercel では見つからない、を手元のビルドで止める）。
// works.ts は "use client" の Nav からも読まれるので fs はここに分ける。generateStaticParams（ビルド時）から呼ぶ
export function assertWorkPhotosExist(series: Series[]): void {
  const root = path.join(process.cwd(), "public");
  const listing = new Map<string, Set<string>>();
  const names = (dir: string) => {
    if (!listing.has(dir)) {
      let entries: string[] = [];
      try {
        entries = readdirSync(dir);
      } catch {
        entries = [];
      }
      listing.set(dir, new Set(entries));
    }
    return listing.get(dir)!;
  };
  const exists = (p: string) => {
    const parts = p.split("/").filter(Boolean);
    if (parts.length === 0 || parts.includes("..")) return false;
    let dir = root;
    for (const part of parts) {
      if (!names(dir).has(part)) return false; // 1段ずつ、名前が大文字小文字まで一致するか
      dir = path.join(dir, part);
    }
    try {
      return statSync(dir).isFile(); // "/images/" のようなフォルダは不可
    } catch {
      return false;
    }
  };
  const missing: string[] = [];
  for (const s of series) {
    for (const p of new Set([...s.photos, s.cover])) {
      if (!exists(p)) missing.push(`${s.slug}: ${p}`);
    }
  }
  if (missing.length) {
    throw new Error(`works.json: photo files not found in public/ (case-sensitive): ${missing.join(", ")}`);
  }
}
