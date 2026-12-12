import { platformTemplates } from "./index.ts";

const commands = Object.values(platformTemplates)
  .flatMap((versions) => Object.values(versions))
  .flatMap((platform) => platform.groups.flatMap((group) => group.commands));

const unlabeled = commands.filter((command) => !command.comment.trim());

if (unlabeled.length > 0) {
  throw new Error(
    `Commands without a comment:\n${unlabeled
      .map((command) => command.cmd)
      .join("\n")}`,
  );
}

console.log(`labeled ${commands.length} commands`);
