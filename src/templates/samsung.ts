import type { PlatformVersions } from "./types";

export const samsung: PlatformVersions = {
  v14: {
    id: "samsung",
    name: "Samsung TV (Tizen OS)",
    groups: [
      {
        name: "QuickBrick setup",
        commands: [
          "cd ${HOME}/projects/applicaster/samsung/QuickBrick",
          "git reset --hard HEAD && git clean -xfd",
          "yarn && yarn zapplicaster prepare -a <APP_ID>",
          "yarn start:web",
        ],
      },
      {
        name: "TS and build",
        commands: [
          "cd ${HOME}/projects/applicaster/samsung/QuickBrick",
          'yarn build:ts && NODE_OPTIONS="--openssl-legacy-provider --use-openssl-ca" yarn build:web',
        ],
      },
      {
        name: "Install on device",
        commands: [
          "sdb disconnect 192.168.88.108 && sdb connect 192.168.88.108",
          "tizen package --type wgt --output ./ --sign Ruslan7 -- ./source",
          "mv Pure\\ Flix.wgt com.apppureflix_10.4.99-build.117-debug.wgt",
          "tizen package --type wgt --sign Ruslan7 -- ./com.apppureflix_10.4.99-build.117-debug.wgt",
          "tizen install -t UE43AU7100UXCE --name ./com.apppureflix_10.4.99-build.117-debug.wgt",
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
          "cd ${HOME}/projects/applicaster/samsung/QuickBrick",
          "git reset --hard HEAD && git clean -xfd",
          "nvm use 24",
          "yarn && yarn zapplicaster prepare -a <APP_ID>",
          "yarn start:web",
        ],
      },
      {
        name: "TS and build",
        commands: [
          "cd ${HOME}/projects/applicaster/samsung/QuickBrick",
          "nvm use 24",
          'yarn build:ts && NODE_OPTIONS="--openssl-legacy-provider --use-openssl-ca" yarn build:web',
        ],
      },
      {
        name: "Install on device",
        commands: [
          "sdb disconnect 192.168.88.108 && sdb connect 192.168.88.108",
          "tizen package --type wgt --output ./ --sign Ruslan7 -- ./source",
          "mv Pure\\ Flix.wgt com.apppureflix_10.4.99-build.117-debug.wgt",
          "tizen package --type wgt --sign Ruslan7 -- ./com.apppureflix_10.4.99-build.117-debug.wgt",
          "tizen install -t UE43AU7100UXCE --name ./com.apppureflix_10.4.99-build.117-debug.wgt",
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
          "cd ${HOME}/projects/applicaster/samsung/QuickBrick",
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
          "cd ${HOME}/projects/applicaster/samsung/QuickBrick",
          "yarn build:ts && yarn build:web",
        ],
      },
      {
        name: "Install on device",
        commands: [
          "sdb disconnect 192.168.88.108 && sdb connect 192.168.88.108",
          "tizen package --type wgt --output ./ --sign Ruslan7 -- ./source",
          "mv Pure\\ Flix.wgt com.apppureflix_10.4.99-build.117-debug.wgt",
          "tizen package --type wgt --sign Ruslan7 -- ./com.apppureflix_10.4.99-build.117-debug.wgt",
          "tizen install -t UE43AU7100UXCE --name ./com.apppureflix_10.4.99-build.117-debug.wgt",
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
          "cd ${HOME}/projects/applicaster/samsung/QuickBrick",
          "git reset --hard HEAD && git clean -xfd",
          "nvm use 24",
          "yarn && yarn zapplicaster prepare -a <APP_ID>",
          "yarn start",
        ],
      },
      {
        name: "TS and build",
        commands: [
          "cd ${HOME}/projects/applicaster/samsung/QuickBrick",
          "yarn build:ts && yarn build:web",
        ],
      },
      {
        name: "Install on device",
        commands: [
          "sdb disconnect 192.168.88.108 && sdb connect 192.168.88.108",
          "tizen package --type wgt --output ./ --sign Ruslan7 -- ./source",
          "mv Pure\\ Flix.wgt com.apppureflix_10.4.99-build.117-debug.wgt",
          "tizen package --type wgt --sign Ruslan7 -- ./com.apppureflix_10.4.99-build.117-debug.wgt",
          "tizen install -t UE43AU7100UXCE --name ./com.apppureflix_10.4.99-build.117-debug.wgt",
        ],
      },
    ],
  },
};
