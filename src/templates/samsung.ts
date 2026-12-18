import type { PlatformVersions } from "./types";

export const samsung: PlatformVersions = {
  v14: {
    id: "samsung",
    name: "Samsung TV (Tizen OS)",
    groups: [
      {
        name: "QuickBrick setup",
        commands: [
          {
            cmd: "cd ${HOME}/projects/applicaster/samsung/QuickBrick",
            comment: "We open the Samsung TV QuickBrick project.",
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
            cmd: "cd ${HOME}/projects/applicaster/samsung/QuickBrick",
            comment: "We open the Samsung TV QuickBrick project.",
          },
          {
            cmd: 'yarn build:ts && NODE_OPTIONS="--openssl-legacy-provider --use-openssl-ca" yarn build:web',
            comment:
              "We build TypeScript and the web bundle with the legacy OpenSSL provider.",
          },
        ],
      },
      {
        name: "Install on device",
        commands: [
          {
            cmd: "sdb disconnect 192.168.88.108 && sdb connect 192.168.88.108",
            comment: "We connect to the Samsung TV.",
          },
          {
            cmd: "tizen package --type wgt --output ./ --sign Ruslan7 -- ./source",
            comment: "We package the Tizen widget.",
          },
          {
            cmd: "mv Pure\\ Flix.wgt com.apppureflix_10.4.99-build.117-debug.wgt",
            comment: "We rename the widget package.",
          },
          {
            cmd: "tizen package --type wgt --sign Ruslan7 -- ./com.apppureflix_10.4.99-build.117-debug.wgt",
            comment: "We sign the Tizen widget.",
          },
          {
            cmd: "tizen install -t UE43AU7100UXCE --name ./com.apppureflix_10.4.99-build.117-debug.wgt",
            comment: "We install the widget on the Samsung TV.",
          },
        ],
      },
    ],
  },
  v15: {
    id: "samsung",
    name: "Samsung TV (Tizen OS)",
    groups: [
      {
        name: "QuickBrick setup",
        commands: [
          {
            cmd: "cd ${HOME}/projects/applicaster/samsung/QuickBrick",
            comment: "We open the Samsung TV QuickBrick project.",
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
            cmd: "cd ${HOME}/projects/applicaster/samsung/QuickBrick",
            comment: "We open the Samsung TV QuickBrick project.",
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
      {
        name: "Install on device",
        commands: [
          {
            cmd: "sdb disconnect 192.168.88.108 && sdb connect 192.168.88.108",
            comment: "We connect to the Samsung TV.",
          },
          {
            cmd: "tizen package --type wgt --output ./ --sign Ruslan7 -- ./source",
            comment: "We package the Tizen widget.",
          },
          {
            cmd: "mv Pure\\ Flix.wgt com.apppureflix_10.4.99-build.117-debug.wgt",
            comment: "We rename the widget package.",
          },
          {
            cmd: "tizen package --type wgt --sign Ruslan7 -- ./com.apppureflix_10.4.99-build.117-debug.wgt",
            comment: "We sign the Tizen widget.",
          },
          {
            cmd: "tizen install -t UE43AU7100UXCE --name ./com.apppureflix_10.4.99-build.117-debug.wgt",
            comment: "We install the widget on the Samsung TV.",
          },
        ],
      },
    ],
  },
  v16: {
    id: "samsung",
    name: "Samsung TV (Tizen OS)",
    groups: [
      {
        name: "QuickBrick setup",
        commands: [
          {
            cmd: "cd ${HOME}/projects/applicaster/samsung/QuickBrick",
            comment: "We open the Samsung TV QuickBrick project.",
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
            cmd: "cd ${HOME}/projects/applicaster/samsung/QuickBrick",
            comment: "We open the Samsung TV QuickBrick project.",
          },
          {
            cmd: "yarn build:ts && yarn build:web",
            comment: "We build TypeScript and the web bundle.",
          },
        ],
      },
      {
        name: "Install on device",
        commands: [
          {
            cmd: "sdb disconnect 192.168.88.108 && sdb connect 192.168.88.108",
            comment: "We connect to the Samsung TV.",
          },
          {
            cmd: "tizen package --type wgt --output ./ --sign Ruslan7 -- ./source",
            comment: "We package the Tizen widget.",
          },
          {
            cmd: "mv Pure\\ Flix.wgt com.apppureflix_10.4.99-build.117-debug.wgt",
            comment: "We rename the widget package.",
          },
          {
            cmd: "tizen package --type wgt --sign Ruslan7 -- ./com.apppureflix_10.4.99-build.117-debug.wgt",
            comment: "We sign the Tizen widget.",
          },
          {
            cmd: "tizen install -t UE43AU7100UXCE --name ./com.apppureflix_10.4.99-build.117-debug.wgt",
            comment: "We install the widget on the Samsung TV.",
          },
        ],
      },
    ],
  },
  "v16.1": {
    id: "samsung",
    name: "Samsung TV (Tizen OS)",
    groups: [
      {
        name: "QuickBrick setup",
        commands: [
          {
            cmd: "cd ${HOME}/projects/applicaster/samsung/QuickBrick",
            comment: "We open the Samsung TV QuickBrick project.",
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
            cmd: "cd ${HOME}/projects/applicaster/samsung/QuickBrick",
            comment: "We open the Samsung TV QuickBrick project.",
          },
          {
            cmd: "yarn build:ts && yarn build:web",
            comment: "We build TypeScript and the web bundle.",
          },
        ],
      },
      {
        name: "Install on device",
        commands: [
          {
            cmd: "sdb disconnect 192.168.88.108 && sdb connect 192.168.88.108",
            comment: "We connect to the Samsung TV.",
          },
          {
            cmd: "tizen package --type wgt --output ./ --sign Ruslan7 -- ./source",
            comment: "We package the Tizen widget.",
          },
          {
            cmd: "mv Pure\\ Flix.wgt com.apppureflix_10.4.99-build.117-debug.wgt",
            comment: "We rename the widget package.",
          },
          {
            cmd: "tizen package --type wgt --sign Ruslan7 -- ./com.apppureflix_10.4.99-build.117-debug.wgt",
            comment: "We sign the Tizen widget.",
          },
          {
            cmd: "tizen install -t UE43AU7100UXCE --name ./com.apppureflix_10.4.99-build.117-debug.wgt",
            comment: "We install the widget on the Samsung TV.",
          },
        ],
      },
    ],
  },
  v17: {
    id: "samsung",
    name: "Samsung TV (Tizen OS)",
    groups: [
      {
        name: "QuickBrick setup",
        commands: [
          {
            cmd: "cd ${HOME}/projects/applicaster/samsung/QuickBrick",
            comment: "We open the Samsung TV QuickBrick project.",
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
            cmd: "cd ${HOME}/projects/applicaster/samsung/QuickBrick",
            comment: "We open the Samsung TV QuickBrick project.",
          },
          {
            cmd: "yarn build:ts && yarn build:web",
            comment: "We build TypeScript and the web bundle.",
          },
        ],
      },
      {
        name: "Install on device",
        commands: [
          {
            cmd: "sdb disconnect 192.168.88.108 && sdb connect 192.168.88.108",
            comment: "We connect to the Samsung TV.",
          },
          {
            cmd: "tizen package --type wgt --output ./ --sign Ruslan7 -- ./source",
            comment: "We package the Tizen widget.",
          },
          {
            cmd: "mv Pure\\ Flix.wgt com.apppureflix_10.4.99-build.117-debug.wgt",
            comment: "We rename the widget package.",
          },
          {
            cmd: "tizen package --type wgt --sign Ruslan7 -- ./com.apppureflix_10.4.99-build.117-debug.wgt",
            comment: "We sign the Tizen widget.",
          },
          {
            cmd: "tizen install -t UE43AU7100UXCE --name ./com.apppureflix_10.4.99-build.117-debug.wgt",
            comment: "We install the widget on the Samsung TV.",
          },
        ],
      },
    ],
  },
};
