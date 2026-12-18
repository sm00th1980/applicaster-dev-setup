import { describe, expect, it } from "vitest";
import { generateCommands, platformTemplates } from "./index";
import type { PlatformId, PlatformTemplate, QuickBrickVersion } from "./types";

export const APP_ID = "dae0baf4-262d-41b0-9044-37de74982a6f";

const versions: QuickBrickVersion[] = ["v14", "v15", "v16", "v16.1", "v17"];
const platformIds = Object.keys(platformTemplates) as PlatformId[];

export const templateCommands = (template: PlatformTemplate) =>
  template.groups.flatMap((group) => group.commands);

const allCommands = platformIds
  .flatMap((platform) =>
    versions.map((version) => platformTemplates[platform][version]),
  )
  .flatMap(templateCommands);

describe("platform templates", () => {
  it("ships every QuickBrick version for every platform", () => {
    for (const platform of platformIds) {
      for (const version of versions) {
        expect(platformTemplates[platform][version]).toBeDefined();
      }
    }
  });

  it("labels every command with a comment", () => {
    const unlabeled = allCommands
      .filter((command) => !command.comment.trim())
      .map((command) => command.cmd);
    expect(unlabeled).toEqual([]);
  });

  it("names each version by the platform that owns it", () => {
    // the UI keys its "Copied!" feedback on this id
    for (const platform of platformIds) {
      for (const version of versions) {
        const template = platformTemplates[platform][version];
        expect(template.id).toBe(platform);
        expect(template.name).not.toBe("");
        expect(template.groups.length).toBeGreaterThan(0);
        for (const group of template.groups) {
          expect(group.name).not.toBe("");
          expect(group.commands.length).toBeGreaterThan(0);
        }
      }
    }
  });
});

describe("generateCommands", () => {
  it("substitutes the app id in every template", () => {
    for (const platform of platformIds) {
      for (const version of versions) {
        const commands = templateCommands(
          generateCommands(platformTemplates[platform][version], APP_ID),
        );
        expect(
          commands.filter((command) => command.cmd.includes("<APP_ID>")),
        ).toEqual([]);
        expect(commands.some((command) => command.cmd.includes(APP_ID))).toBe(
          true,
        );
      }
    }
  });

  it("replaces every occurrence inside one command", () => {
    const template: PlatformTemplate = {
      id: "example",
      name: "Example",
      groups: [
        {
          name: "group",
          commands: [
            {
              cmd: "run <APP_ID> --copy <APP_ID>",
              comment: "We run it twice.",
            },
          ],
        },
      ],
    };
    expect(generateCommands(template, APP_ID).groups[0].commands[0].cmd).toBe(
      `run ${APP_ID} --copy ${APP_ID}`,
    );
  });

  it("keeps comments and group names untouched", () => {
    const template = platformTemplates.androidtv.v15;
    const shape = (candidate: PlatformTemplate) =>
      candidate.groups.map((group) => ({
        name: group.name,
        comments: group.commands.map((command) => command.comment),
      }));
    expect(shape(generateCommands(template, APP_ID))).toEqual(shape(template));
  });

  it("does not mutate the shared template", () => {
    const template = platformTemplates.ios.v14;
    const before = JSON.stringify(template);
    generateCommands(template, APP_ID);
    expect(JSON.stringify(template)).toBe(before);
  });
});
