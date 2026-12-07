import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const skillPath = path.resolve(__dirname, '../skills/using-superpowers/SKILL.md');

let skillContent = '';
try {
  skillContent = fs.readFileSync(skillPath, 'utf8');
} catch {
  skillContent = 'Read .agent/skills/using-superpowers/SKILL.md before responding.';
}

const message = `<EXTREMELY_IMPORTANT>
You have superpowers.

Below is the \`using-superpowers\` skill from this repository. Follow it from the very first turn before responding:

${skillContent}
</EXTREMELY_IMPORTANT>`;

process.stdout.write(
  JSON.stringify({
    injectSteps: [
      {
        systemMessage: {
          systemMessage: message,
        },
      },
    ],
  })
);
