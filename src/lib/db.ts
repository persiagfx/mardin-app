import { DatabaseSync } from "node:sqlite";
import path from "node:path";
import fs from "node:fs";

const dataDir = path.join(process.cwd(), "data");
if (!fs.existsSync(dataDir)) fs.mkdirSync(dataDir, { recursive: true });

const db = new DatabaseSync(path.join(dataDir, "submissions.db"));

db.exec(`
  CREATE TABLE IF NOT EXISTS submissions (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    phone TEXT NOT NULL,
    real_age INTEGER,
    joint_age INTEGER,
    total_score INTEGER,
    profile TEXT,
    answers_json TEXT,
    created_at TEXT NOT NULL DEFAULT (datetime('now'))
  )
`);

export type SubmissionInput = {
  phone: string;
  realAge: number;
  jointAge: number;
  totalScore: number;
  profile: string;
  answers: unknown;
};

export function insertSubmission(input: SubmissionInput) {
  const stmt = db.prepare(
    `INSERT INTO submissions (phone, real_age, joint_age, total_score, profile, answers_json)
     VALUES (?, ?, ?, ?, ?, ?)`
  );
  const result = stmt.run(
    input.phone,
    input.realAge,
    input.jointAge,
    input.totalScore,
    input.profile,
    JSON.stringify(input.answers)
  );
  return result.lastInsertRowid;
}
