import { android } from "./android";
import { androidtv } from "./androidtv";
import { firetv } from "./firetv";
import { ios } from "./ios";
import { lg } from "./lg";
import { samsung } from "./samsung";
import { tvos } from "./tvos";
import type { PlatformTemplate, PlatformTemplates } from "./types";

export type {
  CommandLine,
  CommandGroup,
  PlatformId,
  PlatformTemplate,
  PlatformTemplates,
  PlatformVersions,
  QuickBrickVersion,
} from "./types";

function generateCommandLine(line: string, appId: string): string {
  return line.replaceAll("<APP_ID>", appId);
}

export function generateCommands(
  template: PlatformTemplate,
  appId: string,
): PlatformTemplate {
  return {
    ...template,
    groups: template.groups.map((group) => ({
      ...group,
      commands: group.commands.map((cmd) => generateCommandLine(cmd, appId)),
    })),
  };
}

export const platformTemplates: PlatformTemplates = {
  ios,
  android,
  tvos,
  androidtv,
  firetv,
  samsung,
  lg,
};
