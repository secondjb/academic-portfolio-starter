import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const skillPath = path.resolve(__dirname, '../skills/using-superpowers/SKILL.md');

let skillContent = '';
try {
  skillContent = fs.readFileSync(skillPath, 'utf8');
} catch {
  skillContent = 'Read .claude/skills/using-superpowers/SKILL.md before responding.';
}

process.stdout.write(
  JSON.stringify({
    hookSpecificOutput: {
      hookEventName: 'SessionStart',
      additionalContext: `<EXTREMELY_IMPORTANT>\nYou have superpowers.\n\n${skillContent}\n</EXTREMELY_IMPORTANT>`,
    },
  })
);
