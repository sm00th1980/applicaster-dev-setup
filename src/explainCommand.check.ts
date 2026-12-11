import { explainCommand } from "./explainCommand.ts";
import { platformTemplates } from "./templates/index.ts";

const commands = Object.values(platformTemplates)
  .flatMap((versions) => Object.values(versions))
  .flatMap((platform) =>
    platform.groups.flatMap((group) => group.commands),
  );

const missing = commands.filter(
  (command) => explainCommand(command) === "Run this command.",
);

if (missing.length > 0) {
  throw new Error(`Unlabeled commands:\n${missing.join("\n")}`);
}

const latest = explainCommand(
  'git checkout "$(git tag --sort=-creatordate | head -n 1)"',
);

if (latest !== "We are switching to the latest tag.") {
  throw new Error(latest);
}

const stableTag = explainCommand(
  "git checkout \"$(git tag --sort=-v:refname | grep -m1 -E '^10\\.0\\.[0-9]+$')\"",
);

if (stableTag !== "We switch to the newest stable 10.0.x tag.") {
  throw new Error(stableTag);
}

console.log(`labeled ${commands.length} commands`);
