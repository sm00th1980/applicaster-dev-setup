import type { PlatformVersions } from "./types";

export const androidtv: PlatformVersions = {
  v14: {
    id: "androidtv",
    name: "AndroidTV",
    groups: [
      {
        name: "QuickBrick setup",
        commands: [
          {
            cmd: "cd ${HOME}/projects/applicaster/androidtv/QuickBrick",
            comment: "We open the Android TV QuickBrick project.",
          },
          {
            cmd: "git reset --hard HEAD && git clean -xfd",
            comment: "We discard local changes and untracked files.",
          },
          {
            cmd: "nvm use 20",
            comment: "We switch to Node 20.",
          },
          {
            cmd: "yarn && yarn zapplicaster prepare -a <APP_ID>",
            comment: "We install dependencies and prepare the app.",
          },
          {
            cmd: '/bin/bash -c "$(curl -fsSL https://applicaster-dev-setup.vercel.app/setup/androidtv/setup.sh)"',
            comment: "We run the Android TV setup script.",
          },
          {
            cmd: "yarn start",
            comment: "We start the React Native packager.",
          },
        ],
      },
      {
        name: "Native setup",
        commands: [
          {
            cmd: "cd ${HOME}/projects/applicaster/androidtv/zapp-platform-android",
            comment: "We open the Android TV native project.",
          },
          {
            cmd: "git reset --hard HEAD && git clean -xfd",
            comment: "We discard local changes and untracked files.",
          },
          {
            cmd: 'git checkout "$(git tag --sort=-creatordate | head -n 1)"',
            comment: "We are switching to the latest tag.",
          },
          {
            cmd: "rvm use 2.7.8-perf && bundle update --bundler && bundle exec rake prepare_workspace VERSION=<APP_ID>",
            comment: "We prepare the native Android workspace for this app.",
          },
        ],
      },
      {
        name: "Deploy to emulator",
        commands: [
          {
            cmd: "cd ${HOME}/projects/applicaster/androidtv/zapp-platform-android",
            comment: "We open the Android TV native project.",
          },
          {
            cmd: 'DEVICE=$(adb devices | awk \'NR>1 && $1 ~ /^emulator-/ && $2 == "device" {print $1; exit}\') && adb -s "$DEVICE" reverse tcp:8081 tcp:8081 && ANDROID_SERIAL="$DEVICE" ./gradlew installTvGoogleDebug -PREACT_NATIVE_PACKAGER_ROOT=localhost:8081',
            comment: "We install the Android TV debug build on the emulator.",
          },
        ],
      },
      {
        name: "Build release and deploy to device",
        commands: [
          {
            cmd: "cd ${HOME}/projects/applicaster/androidtv/QuickBrick",
            comment: "We open the Android TV QuickBrick project.",
          },
          {
            cmd: "rm -f ./android/main.hbc",
            comment: "We remove the previous Hermes bundle.",
          },
          {
            cmd: "rm -f ../zapp-platform-android/app/build/outputs/apk/tvGoogle/release/app-tv-google-release.apk",
            comment: "We remove the previous release APK.",
          },
          {
            cmd: "yarn build:ts && yarn build:android_tv && yarn build:hermes:android",
            comment:
              "We build TypeScript, the Android TV bundle, and the Hermes bytecode.",
          },
          {
            cmd: "cp ./android/main.hbc ../zapp-platform-android/app/src/tvGoogle/assets",
            comment:
              "We copy the Hermes bundle into the Android TV app assets.",
          },
          {
            cmd: "cd ${HOME}/projects/applicaster/androidtv/zapp-platform-android",
            comment: "We open the Android TV native project.",
          },
          {
            cmd: '/bin/bash -c "$(curl -fsSL https://applicaster-dev-setup.vercel.app/setup/androidtv/patch-release-signing-debug.sh)"',
            comment: "We point release signing at the debug keystore.",
          },
          {
            cmd: "./gradlew assembleRelease",
            comment: "We build the release APK.",
          },
          {
            cmd: "adb disconnect 192.168.88.121 2>/dev/null || true && adb connect 192.168.88.121 && adb -s 192.168.88.121:5555 install -r ./app/build/outputs/apk/tvGoogle/release/app-tv-google-release.apk",
            comment: "We install the release APK on the TV device.",
          },
        ],
      },
    ],
  },
  v15: {
    id: "androidtv",
    name: "AndroidTV",
    groups: [
      {
        name: "QuickBrick setup",
        commands: [
          {
            cmd: "cd ${HOME}/projects/applicaster/androidtv/QuickBrick",
            comment: "We open the Android TV QuickBrick project.",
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
            cmd: '/bin/bash -c "$(curl -fsSL https://applicaster-dev-setup.vercel.app/setup/androidtv/setup.sh)"',
            comment: "We run the Android TV setup script.",
          },
          {
            cmd: "yarn start",
            comment: "We start the React Native packager.",
          },
        ],
      },
      {
        name: "Native setup",
        commands: [
          {
            cmd: "cd ${HOME}/projects/applicaster/androidtv/zapp-platform-android",
            comment: "We open the Android TV native project.",
          },
          {
            cmd: "git reset --hard HEAD && git clean -xfd",
            comment: "We discard local changes and untracked files.",
          },
          {
            cmd: 'git checkout "$(git tag --sort=-creatordate | head -n 1)"',
            comment: "We are switching to the latest tag.",
          },
          {
            cmd: "rvm use 2.7.8-perf && bundle update --bundler && bundle exec rake prepare_workspace VERSION=<APP_ID>",
            comment: "We prepare the native Android workspace for this app.",
          },
        ],
      },
      {
        name: "Deploy to emulator",
        commands: [
          {
            cmd: "cd ${HOME}/projects/applicaster/androidtv/zapp-platform-android",
            comment: "We open the Android TV native project.",
          },
          {
            cmd: 'DEVICE=$(adb devices | awk \'NR>1 && $1 ~ /^emulator-/ && $2 == "device" {print $1; exit}\') && adb -s "$DEVICE" reverse tcp:8081 tcp:8081 && ANDROID_SERIAL="$DEVICE" ./gradlew installTvGoogleDebug -PREACT_NATIVE_PACKAGER_ROOT=localhost:8081',
            comment: "We install the Android TV debug build on the emulator.",
          },
        ],
      },
      {
        name: "Build release and deploy to device",
        commands: [
          {
            cmd: "cd ${HOME}/projects/applicaster/androidtv/QuickBrick",
            comment: "We open the Android TV QuickBrick project.",
          },
          {
            cmd: "rm -f ./android/main.hbc",
            comment: "We remove the previous Hermes bundle.",
          },
          {
            cmd: "rm -f ../zapp-platform-android/app/build/outputs/apk/tvGoogle/release/app-tv-google-release.apk",
            comment: "We remove the previous release APK.",
          },
          {
            cmd: "nvm use 24",
            comment: "We switch to Node 24.",
          },
          {
            cmd: "yarn build:ts && yarn build:android_tv && yarn build:hermes:android",
            comment:
              "We build TypeScript, the Android TV bundle, and the Hermes bytecode.",
          },
          {
            cmd: "cp ./android/main.hbc ../zapp-platform-android/app/src/tvGoogle/assets",
            comment:
              "We copy the Hermes bundle into the Android TV app assets.",
          },
          {
            cmd: "cd ${HOME}/projects/applicaster/androidtv/zapp-platform-android",
            comment: "We open the Android TV native project.",
          },
          {
            cmd: '/bin/bash -c "$(curl -fsSL https://applicaster-dev-setup.vercel.app/setup/androidtv/patch-release-signing-debug.sh)"',
            comment: "We point release signing at the debug keystore.",
          },
          {
            cmd: "./gradlew assembleRelease",
            comment: "We build the release APK.",
          },
          {
            cmd: "adb disconnect 192.168.88.121 2>/dev/null || true && adb connect 192.168.88.121 && adb -s 192.168.88.121:5555 install -r ./app/build/outputs/apk/tvGoogle/release/app-tv-google-release.apk",
            comment: "We install the release APK on the TV device.",
          },
        ],
      },
    ],
  },
  v16: {
    id: "androidtv",
    name: "AndroidTV",
    groups: [
      {
        name: "QuickBrick setup",
        commands: [
          {
            cmd: "cd ${HOME}/projects/applicaster/androidtv/QuickBrick",
            comment: "We open the Android TV QuickBrick project.",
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
            cmd: "nvm use 20",
            comment: "We switch to Node 20.",
          },
          {
            cmd: "yarn && yarn zapplicaster prepare -a <APP_ID>",
            comment: "We install dependencies and prepare the app.",
          },
          {
            cmd: '/bin/bash -c "$(curl -fsSL https://applicaster-dev-setup.vercel.app/setup/androidtv/setup.sh)"',
            comment: "We run the Android TV setup script.",
          },
          {
            cmd: "yarn start",
            comment: "We start the React Native packager.",
          },
        ],
      },
      {
        name: "Native setup",
        commands: [
          {
            cmd: "cd ${HOME}/projects/applicaster/androidtv/zapp-platform-android",
            comment: "We open the Android TV native project.",
          },
          {
            cmd: "git reset --hard HEAD && git clean -xfd",
            comment: "We discard local changes and untracked files.",
          },
          {
            cmd: "git checkout master",
            comment: "We switch to master.",
          },
          {
            cmd: "git pull",
            comment: "We pull the latest commits.",
          },
          {
            cmd: "rvm use 2.7.8-perf && bundle update --bundler && bundle exec rake prepare_workspace VERSION=<APP_ID>",
            comment: "We prepare the native Android workspace for this app.",
          },
        ],
      },
      {
        name: "Deploy to emulator",
        commands: [
          {
            cmd: "cd ${HOME}/projects/applicaster/androidtv/zapp-platform-android",
            comment: "We open the Android TV native project.",
          },
          {
            cmd: 'DEVICE=$(adb devices | awk \'NR>1 && $1 ~ /^emulator-/ && $2 == "device" {print $1; exit}\') && adb -s "$DEVICE" reverse tcp:8081 tcp:8081 && ANDROID_SERIAL="$DEVICE" ./gradlew installTvGoogleDebug -PREACT_NATIVE_PACKAGER_ROOT=localhost:8081',
            comment: "We install the Android TV debug build on the emulator.",
          },
        ],
      },
      {
        name: "Build release and deploy to device",
        commands: [
          {
            cmd: "cd ${HOME}/projects/applicaster/androidtv/QuickBrick",
            comment: "We open the Android TV QuickBrick project.",
          },
          {
            cmd: "rm -f ./android/main.hbc",
            comment: "We remove the previous Hermes bundle.",
          },
          {
            cmd: "rm -f ../zapp-platform-android/app/build/outputs/apk/tvGoogle/release/app-tv-google-release.apk",
            comment: "We remove the previous release APK.",
          },
          {
            cmd: '/bin/bash -c "$(curl -fsSL https://applicaster-dev-setup.vercel.app/setup/androidtv/patch-package-json.sh)"',
            comment: "We patch package.json for the Android TV release build.",
          },
          {
            cmd: "yarn build:ts && yarn build:android && yarn build:hermes:android",
            comment:
              "We build TypeScript, the Android bundle, and the Hermes bytecode.",
          },
          {
            cmd: "cp ./android/main.hbc ../zapp-platform-android/app/src/tvGoogle/assets",
            comment:
              "We copy the Hermes bundle into the Android TV app assets.",
          },
          {
            cmd: "cd ${HOME}/projects/applicaster/androidtv/zapp-platform-android",
            comment: "We open the Android TV native project.",
          },
          {
            cmd: '/bin/bash -c "$(curl -fsSL https://applicaster-dev-setup.vercel.app/setup/androidtv/patch-release-signing-debug.sh)"',
            comment: "We point release signing at the debug keystore.",
          },
          {
            cmd: "./gradlew assembleRelease",
            comment: "We build the release APK.",
          },
          {
            cmd: "adb disconnect 192.168.88.121 2>/dev/null || true && adb connect 192.168.88.121 && adb -s 192.168.88.121:5555 install -r ./app/build/outputs/apk/tvGoogle/release/app-tv-google-release.apk",
            comment: "We install the release APK on the TV device.",
          },
        ],
      },
    ],
  },
  "v16.1": {
    id: "androidtv",
    name: "AndroidTV",
    groups: [
      {
        name: "QuickBrick setup",
        commands: [
          {
            cmd: "cd ${HOME}/projects/applicaster/androidtv/QuickBrick",
            comment: "We open the Android TV QuickBrick project.",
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
            cmd: "nvm use 20",
            comment: "We switch to Node 20.",
          },
          {
            cmd: "yarn && yarn zapplicaster prepare -a <APP_ID>",
            comment: "We install dependencies and prepare the app.",
          },
          {
            cmd: '/bin/bash -c "$(curl -fsSL https://applicaster-dev-setup.vercel.app/setup/androidtv/setup.sh)"',
            comment: "We run the Android TV setup script.",
          },
          {
            cmd: "yarn start",
            comment: "We start the React Native packager.",
          },
        ],
      },
      {
        name: "Native setup",
        commands: [
          {
            cmd: "cd ${HOME}/projects/applicaster/androidtv/zapp-platform-android",
            comment: "We open the Android TV native project.",
          },
          {
            cmd: "git reset --hard HEAD && git clean -xfd",
            comment: "We discard local changes and untracked files.",
          },
          {
            cmd: "git checkout master",
            comment: "We switch to master.",
          },
          {
            cmd: "git pull",
            comment: "We pull the latest commits.",
          },
          {
            cmd: "rvm use 2.7.8-perf && bundle update --bundler && bundle exec rake prepare_workspace VERSION=<APP_ID>",
            comment: "We prepare the native Android workspace for this app.",
          },
        ],
      },
      {
        name: "Deploy to emulator",
        commands: [
          {
            cmd: "cd ${HOME}/projects/applicaster/androidtv/zapp-platform-android",
            comment: "We open the Android TV native project.",
          },
          {
            cmd: 'DEVICE=$(adb devices | awk \'NR>1 && $1 ~ /^emulator-/ && $2 == "device" {print $1; exit}\') && adb -s "$DEVICE" reverse tcp:8081 tcp:8081 && ANDROID_SERIAL="$DEVICE" ./gradlew installTvGoogleDebug -PREACT_NATIVE_PACKAGER_ROOT=localhost:8081',
            comment: "We install the Android TV debug build on the emulator.",
          },
        ],
      },
      {
        name: "Build release and deploy to device",
        commands: [
          {
            cmd: "cd ${HOME}/projects/applicaster/androidtv/QuickBrick",
            comment: "We open the Android TV QuickBrick project.",
          },
          {
            cmd: "rm -f ./android/main.hbc",
            comment: "We remove the previous Hermes bundle.",
          },
          {
            cmd: "rm -f ../zapp-platform-android/app/build/outputs/apk/tvGoogle/release/app-tv-google-release.apk",
            comment: "We remove the previous release APK.",
          },
          {
            cmd: '/bin/bash -c "$(curl -fsSL https://applicaster-dev-setup.vercel.app/setup/androidtv/patch-package-json.sh)"',
            comment: "We patch package.json for the Android TV release build.",
          },
          {
            cmd: "yarn build:ts && yarn build:android && yarn build:hermes:android",
            comment:
              "We build TypeScript, the Android bundle, and the Hermes bytecode.",
          },
          {
            cmd: "cp ./android/main.hbc ../zapp-platform-android/app/src/tvGoogle/assets",
            comment:
              "We copy the Hermes bundle into the Android TV app assets.",
          },
          {
            cmd: "cd ${HOME}/projects/applicaster/androidtv/zapp-platform-android",
            comment: "We open the Android TV native project.",
          },
          {
            cmd: '/bin/bash -c "$(curl -fsSL https://applicaster-dev-setup.vercel.app/setup/androidtv/patch-release-signing-debug.sh)"',
            comment: "We point release signing at the debug keystore.",
          },
          {
            cmd: "./gradlew assembleRelease",
            comment: "We build the release APK.",
          },
          {
            cmd: "adb disconnect 192.168.88.121 2>/dev/null || true && adb connect 192.168.88.121 && adb -s 192.168.88.121:5555 install -r ./app/build/outputs/apk/tvGoogle/release/app-tv-google-release.apk",
            comment: "We install the release APK on the TV device.",
          },
        ],
      },
    ],
  },
  v17: {
    id: "androidtv",
    name: "AndroidTV",
    groups: [
      {
        name: "QuickBrick setup",
        commands: [
          {
            cmd: "cd ${HOME}/projects/applicaster/androidtv/QuickBrick",
            comment: "We open the Android TV QuickBrick project.",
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
            cmd: '/bin/bash -c "$(curl -fsSL https://applicaster-dev-setup.vercel.app/setup/androidtv/setup.sh)"',
            comment: "We run the Android TV setup script.",
          },
          {
            cmd: "yarn start",
            comment: "We start the React Native packager.",
          },
        ],
      },
      {
        name: "Native setup",
        commands: [
          {
            cmd: "cd ${HOME}/projects/applicaster/androidtv/zapp-platform-android",
            comment: "We open the Android TV native project.",
          },
          {
            cmd: "git reset --hard HEAD && git clean -xfd",
            comment: "We discard local changes and untracked files.",
          },
          {
            cmd: "git checkout master",
            comment: "We switch to master.",
          },
          {
            cmd: "git pull",
            comment: "We pull the latest commits.",
          },
          {
            cmd: "nvm use 24",
            comment: "We switch to Node 24.",
          },
          {
            cmd: "rvm use 2.7.8-perf && bundle update --bundler && bundle exec rake prepare_workspace VERSION=<APP_ID>",
            comment: "We prepare the native Android workspace for this app.",
          },
        ],
      },
      {
        name: "Deploy to emulator",
        commands: [
          {
            cmd: "cd ${HOME}/projects/applicaster/androidtv/zapp-platform-android",
            comment: "We open the Android TV native project.",
          },
          {
            cmd: 'DEVICE=$(adb devices | awk \'NR>1 && $1 ~ /^emulator-/ && $2 == "device" {print $1; exit}\') && adb -s "$DEVICE" reverse tcp:8081 tcp:8081 && ANDROID_SERIAL="$DEVICE" ./gradlew installTvGoogleDebug -PREACT_NATIVE_PACKAGER_ROOT=localhost:8081',
            comment: "We install the Android TV debug build on the emulator.",
          },
        ],
      },
      {
        name: "Build release and deploy to device",
        commands: [
          {
            cmd: "cd ${HOME}/projects/applicaster/androidtv/QuickBrick",
            comment: "We open the Android TV QuickBrick project.",
          },
          {
            cmd: "rm -f ./android/main.hbc",
            comment: "We remove the previous Hermes bundle.",
          },
          {
            cmd: "rm -f ../zapp-platform-android/app/build/outputs/apk/tvGoogle/release/app-tv-google-release.apk",
            comment: "We remove the previous release APK.",
          },
          {
            cmd: '/bin/bash -c "$(curl -fsSL https://applicaster-dev-setup.vercel.app/setup/androidtv/patch-package-json.sh)"',
            comment: "We patch package.json for the Android TV release build.",
          },
          {
            cmd: "yarn build:ts && yarn build:android && yarn build:hermes:android",
            comment:
              "We build TypeScript, the Android bundle, and the Hermes bytecode.",
          },
          {
            cmd: "cp ./android/main.hbc ../zapp-platform-android/app/src/tvGoogle/assets",
            comment:
              "We copy the Hermes bundle into the Android TV app assets.",
          },
          {
            cmd: "cd ${HOME}/projects/applicaster/androidtv/zapp-platform-android",
            comment: "We open the Android TV native project.",
          },
          {
            cmd: '/bin/bash -c "$(curl -fsSL https://applicaster-dev-setup.vercel.app/setup/androidtv/patch-release-signing-debug.sh)"',
            comment: "We point release signing at the debug keystore.",
          },
          {
            cmd: "./gradlew assembleRelease",
            comment: "We build the release APK.",
          },
          {
            cmd: "adb disconnect 192.168.88.121 2>/dev/null || true && adb connect 192.168.88.121 && adb -s 192.168.88.121:5555 install -r ./app/build/outputs/apk/tvGoogle/release/app-tv-google-release.apk",
            comment: "We install the release APK on the TV device.",
          },
        ],
      },
    ],
  },
};
