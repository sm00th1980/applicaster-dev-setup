import type { PlatformVersions } from "./types";

export const lg: PlatformVersions = {
  v14: {
    id: "lg",
    name: "LG TV (WebOS)",
    groups: [
      {
        name: "QuickBrick setup",
        commands: [
          "cd ${HOME}/projects/applicaster/lg/QuickBrick",
          "git reset --hard HEAD && git clean -xfd",
          "yarn && yarn zapplicaster prepare -a <APP_ID>",
          "yarn start:web",
        ],
      },
      {
        name: "TS and build",
        commands: [
          "cd ${HOME}/projects/applicaster/lg/QuickBrick",
          'yarn build:ts && NODE_OPTIONS="--openssl-legacy-provider --use-openssl-ca" yarn build:web',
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
          "cd ${HOME}/projects/applicaster/lg/QuickBrick",
          "git reset --hard HEAD && git clean -xfd",
          "nvm use 24",
          "yarn && yarn zapplicaster prepare -a <APP_ID>",
          "yarn start:web",
        ],
      },
      {
        name: "TS and build",
        commands: [
          "cd ${HOME}/projects/applicaster/lg/QuickBrick",
          "nvm use 24",
          'yarn build:ts && NODE_OPTIONS="--openssl-legacy-provider --use-openssl-ca" yarn build:web',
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
          "cd ${HOME}/projects/applicaster/lg/QuickBrick",
          "git reset --hard HEAD && git clean -xfd",
          "git checkout release/version-16",
          "git pull",
          "yarn && yarn zapplicaster prepare -a <APP_ID>",
          "yarn start",
        ],
      },
      {
        name: "TS and build",
        commands: [
          "cd ${HOME}/projects/applicaster/lg/QuickBrick",
          "yarn build:ts && yarn build:web",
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
          "cd ${HOME}/projects/applicaster/lg/QuickBrick",
          "git reset --hard HEAD && git clean -xfd",
          "nvm use 24",
          "yarn && yarn zapplicaster prepare -a <APP_ID>",
          "yarn start",
        ],
      },
      {
        name: "TS and build",
        commands: [
          "cd ${HOME}/projects/applicaster/lg/QuickBrick",
          "yarn build:ts && yarn build:web",
        ],
      },
    ],
  },
};
