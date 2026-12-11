export type CommandLine = string;

export type CommandGroup = {
  name: string;
  commands: CommandLine[];
};

export type PlatformTemplate = {
  id: string;
  name: string;
  groups: CommandGroup[];
};

export type QuickBrickVersion = "v14" | "v15" | "v16" | "v17";

export type PlatformId =
  | "ios"
  | "android"
  | "tvos"
  | "androidtv"
  | "firetv"
  | "samsung"
  | "lg";

// every QuickBrick version of a single platform
export type PlatformVersions = Record<QuickBrickVersion, PlatformTemplate>;

export type PlatformTemplates = Record<PlatformId, PlatformVersions>;
