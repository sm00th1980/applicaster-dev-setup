import type { PlatformVersions } from "./types";

export const lg: PlatformVersions = {
  v14: {
    id: "lg",
    name: "LG TV (WebOS)",
    groups: [
      {
        name: "QuickBrick setup",
        commands: [
          {
            cmd: "cd ${HOME}/projects/applicaster/lg/QuickBrick",
            comment: "We open the LG TV QuickBrick project.",
          },
          {
            cmd: "git reset --hard HEAD && git clean -xfd",
            comment: "We discard local changes and untracked files.",
          },
          {
            cmd: "yarn && yarn zapplicaster prepare -a <APP_ID>",
            comment: "We install dependencies and prepare the app.",
          },
          {
            cmd: "yarn start:web",
            comment: "We start the web packager.",
          },
        ],
      },
      {
        name: "TS and build",
        commands: [
          {
            cmd: "cd ${HOME}/projects/applicaster/lg/QuickBrick",
            comment: "We open the LG TV QuickBrick project.",
          },
          {
            cmd: 'yarn build:ts && NODE_OPTIONS="--openssl-legacy-provider --use-openssl-ca" yarn build:web',
            comment:
              "We build TypeScript and the web bundle with the legacy OpenSSL provider.",
          },
        ],
      },
    ],
  },
  v15: {
    id: "lg",
    name: "LG TV (WebOS)",
    groups: [
      {
        name: "QuickBrick setup",
        commands: [
          {
            cmd: "cd ${HOME}/projects/applicaster/lg/QuickBrick",
            comment: "We open the LG TV QuickBrick project.",
          },
          {
            cmd: "git reset --hard HEAD && git clean -xfd",
            comment: "We discard local changes and untracked files.",
          },
          {
            cmd: "nvm use 24",
            comment: "We switch to Node 24.",
          },
          {
            cmd: "yarn && yarn zapplicaster prepare -a <APP_ID>",
            comment: "We install dependencies and prepare the app.",
          },
          {
            cmd: "yarn start:web",
            comment: "We start the web packager.",
          },
        ],
      },
      {
        name: "TS and build",
        commands: [
          {
            cmd: "cd ${HOME}/projects/applicaster/lg/QuickBrick",
            comment: "We open the LG TV QuickBrick project.",
          },
          {
            cmd: "nvm use 24",
            comment: "We switch to Node 24.",
          },
          {
            cmd: 'yarn build:ts && NODE_OPTIONS="--openssl-legacy-provider --use-openssl-ca" yarn build:web',
            comment:
              "We build TypeScript and the web bundle with the legacy OpenSSL provider.",
          },
        ],
      },
    ],
  },
  v16: {
    id: "lg",
    name: "LG TV (WebOS)",
    groups: [
      {
        name: "QuickBrick setup",
        commands: [
          {
            cmd: "cd ${HOME}/projects/applicaster/lg/QuickBrick",
            comment: "We open the LG TV QuickBrick project.",
          },
          {
            cmd: "git reset --hard HEAD && git clean -xfd",
            comment: "We discard local changes and untracked files.",
          },
          {
            cmd: "git checkout release/version-16",
            comment: "We check out release/version-16.",
          },
          {
            cmd: "git pull",
            comment: "We pull the latest commits.",
          },
          {
            cmd: "yarn && yarn zapplicaster prepare -a <APP_ID>",
            comment: "We install dependencies and prepare the app.",
          },
          {
            cmd: "yarn start",
            comment: "We start the React Native packager.",
          },
        ],
      },
      {
        name: "TS and build",
        commands: [
          {
            cmd: "cd ${HOME}/projects/applicaster/lg/QuickBrick",
            comment: "We open the LG TV QuickBrick project.",
          },
          {
            cmd: "yarn build:ts && yarn build:web",
            comment: "We build TypeScript and the web bundle.",
          },
        ],
      },
    ],
  },
  "v16.1": {
    id: "lg",
    name: "LG TV (WebOS)",
    groups: [
      {
        name: "QuickBrick setup",
        commands: [
          {
            cmd: "cd ${HOME}/projects/applicaster/lg/QuickBrick",
            comment: "We open the LG TV QuickBrick project.",
          },
          {
            cmd: "git reset --hard HEAD && git clean -xfd",
            comment: "We discard local changes and untracked files.",
          },
          {
            cmd: "git checkout release/version-16.1",
            comment: "We check out release/version-16.1.",
          },
          {
            cmd: "git pull",
            comment: "We pull the latest commits.",
          },
          {
            cmd: "yarn && yarn zapplicaster prepare -a <APP_ID>",
            comment: "We install dependencies and prepare the app.",
          },
          {
            cmd: "yarn start",
            comment: "We start the React Native packager.",
          },
        ],
      },
      {
        name: "TS and build",
        commands: [
          {
            cmd: "cd ${HOME}/projects/applicaster/lg/QuickBrick",
            comment: "We open the LG TV QuickBrick project.",
          },
          {
            cmd: "yarn build:ts && yarn build:web",
            comment: "We build TypeScript and the web bundle.",
          },
        ],
      },
    ],
  },
  v17: {
    id: "lg",
    name: "LG TV (WebOS)",
    groups: [
      {
        name: "QuickBrick setup",
        commands: [
          {
            cmd: "cd ${HOME}/projects/applicaster/lg/QuickBrick",
            comment: "We open the LG TV QuickBrick project.",
          },
          {
            cmd: "git reset --hard HEAD && git clean -xfd",
            comment: "We discard local changes and untracked files.",
          },
          {
            cmd: "nvm use 24",
            comment: "We switch to Node 24.",
          },
          {
            cmd: "yarn && yarn zapplicaster prepare -a <APP_ID>",
            comment: "We install dependencies and prepare the app.",
          },
          {
            cmd: "yarn start",
            comment: "We start the React Native packager.",
          },
        ],
      },
      {
        name: "TS and build",
        commands: [
          {
            cmd: "cd ${HOME}/projects/applicaster/lg/QuickBrick",
            comment: "We open the LG TV QuickBrick project.",
          },
          {
            cmd: "yarn build:ts && yarn build:web",
            comment: "We build TypeScript and the web bundle.",
          },
        ],
      },
    ],
  },
};
