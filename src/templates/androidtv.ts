import type { PlatformVersions } from "./types";

export const androidtv: PlatformVersions = {
  v14: {
    id: "androidtv",
    name: "AndroidTV",
    groups: [
      {
        name: "QuickBrick setup",
        commands: [
          "cd ${HOME}/projects/applicaster/androidtv/QuickBrick",
          "git reset --hard HEAD && git clean -xfd",
          "nvm use 20",
          "yarn && yarn zapplicaster prepare -a <APP_ID>",
          '/bin/bash -c "$(curl -fsSL https://applicaster-dev-setup.vercel.app/setup/androidtv/setup.sh)"',
          "yarn start",
        ],
      },
      {
        name: "Native setup",
        commands: [
          "cd ${HOME}/projects/applicaster/androidtv/zapp-platform-android",
          "git reset --hard HEAD && git clean -xfd",
          'git checkout "$(git tag --sort=-creatordate | head -n 1)"',
          "rvm use 2.7.8-perf && bundle update --bundler && bundle exec rake prepare_workspace VERSION=<APP_ID>",
        ],
      },
      {
        name: "Deploy to emulator",
        commands: [
          "cd ${HOME}/projects/applicaster/androidtv/zapp-platform-android",
          'DEVICE=$(adb devices | awk \'NR>1 && $1 ~ /^emulator-/ && $2 == "device" {print $1; exit}\') && adb -s "$DEVICE" reverse tcp:8081 tcp:8081 && ANDROID_SERIAL="$DEVICE" ./gradlew installTvGoogleDebug -PREACT_NATIVE_PACKAGER_ROOT=localhost:8081',
        ],
      },
      {
        name: "Build release and deploy to device",
        commands: [
          "cd ${HOME}/projects/applicaster/androidtv/QuickBrick",
          "rm -f ./android/main.hbc",
          "rm -f ../zapp-platform-android/app/build/outputs/apk/tvGoogle/release/app-tv-google-release.apk",
          "yarn build:ts && yarn build:android_tv && yarn build:hermes:android",
          "cp ./android/main.hbc ../zapp-platform-android/app/src/tvGoogle/assets",
          "cd ${HOME}/projects/applicaster/androidtv/zapp-platform-android",
          '/bin/bash -c "$(curl -fsSL https://applicaster-dev-setup.vercel.app/setup/androidtv/patch-release-signing-debug.sh)"',
          "./gradlew assembleRelease",
          "adb disconnect 192.168.88.121 2>/dev/null || true && adb connect 192.168.88.121 && adb -s 192.168.88.121:5555 install -r ./app/build/outputs/apk/tvGoogle/release/app-tv-google-release.apk",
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
          "cd ${HOME}/projects/applicaster/androidtv/QuickBrick",
          "git reset --hard HEAD && git clean -xfd",
          "nvm use 24",
          "yarn && yarn zapplicaster prepare -a <APP_ID>",
          '/bin/bash -c "$(curl -fsSL https://applicaster-dev-setup.vercel.app/setup/androidtv/setup.sh)"',
          "yarn start",
        ],
      },
      {
        name: "Native setup",
        commands: [
          "cd ${HOME}/projects/applicaster/androidtv/zapp-platform-android",
          "git reset --hard HEAD && git clean -xfd",
          'git checkout "$(git tag --sort=-creatordate | head -n 1)"',
          "rvm use 2.7.8-perf && bundle update --bundler && bundle exec rake prepare_workspace VERSION=<APP_ID>",
        ],
      },
      {
        name: "Deploy to emulator",
        commands: [
          "cd ${HOME}/projects/applicaster/androidtv/zapp-platform-android",
          'DEVICE=$(adb devices | awk \'NR>1 && $1 ~ /^emulator-/ && $2 == "device" {print $1; exit}\') && adb -s "$DEVICE" reverse tcp:8081 tcp:8081 && ANDROID_SERIAL="$DEVICE" ./gradlew installTvGoogleDebug -PREACT_NATIVE_PACKAGER_ROOT=localhost:8081',
        ],
      },
      {
        name: "Build release and deploy to device",
        commands: [
          "cd ${HOME}/projects/applicaster/androidtv/QuickBrick",
          "rm -f ./android/main.hbc",
          "rm -f ../zapp-platform-android/app/build/outputs/apk/tvGoogle/release/app-tv-google-release.apk",
          "nvm use 24",
          "yarn build:ts && yarn build:android_tv && yarn build:hermes:android",
          "cp ./android/main.hbc ../zapp-platform-android/app/src/tvGoogle/assets",
          "cd ${HOME}/projects/applicaster/androidtv/zapp-platform-android",
          '/bin/bash -c "$(curl -fsSL https://applicaster-dev-setup.vercel.app/setup/androidtv/patch-release-signing-debug.sh)"',
          "./gradlew assembleRelease",
          "adb disconnect 192.168.88.121 2>/dev/null || true && adb connect 192.168.88.121 && adb -s 192.168.88.121:5555 install -r ./app/build/outputs/apk/tvGoogle/release/app-tv-google-release.apk",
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
          "cd ${HOME}/projects/applicaster/androidtv/QuickBrick",
          "git reset --hard HEAD && git clean -xfd",
          "git checkout release/version-16",
          "git pull",
          "nvm use 20",
          "yarn && yarn zapplicaster prepare -a <APP_ID>",
          '/bin/bash -c "$(curl -fsSL https://applicaster-dev-setup.vercel.app/setup/androidtv/setup.sh)"',
          "yarn start",
        ],
      },
      {
        name: "Native setup",
        commands: [
          "cd ${HOME}/projects/applicaster/androidtv/zapp-platform-android",
          "git reset --hard HEAD && git clean -xfd",
          "git checkout master",
          "git pull",
          "rvm use 2.7.8-perf && bundle update --bundler && bundle exec rake prepare_workspace VERSION=<APP_ID>",
        ],
      },
      {
        name: "Deploy to emulator",
        commands: [
          "cd ${HOME}/projects/applicaster/androidtv/zapp-platform-android",
          'DEVICE=$(adb devices | awk \'NR>1 && $1 ~ /^emulator-/ && $2 == "device" {print $1; exit}\') && adb -s "$DEVICE" reverse tcp:8081 tcp:8081 && ANDROID_SERIAL="$DEVICE" ./gradlew installTvGoogleDebug -PREACT_NATIVE_PACKAGER_ROOT=localhost:8081',
        ],
      },
      {
        name: "Build release and deploy to device",
        commands: [
          "cd ${HOME}/projects/applicaster/androidtv/QuickBrick",
          "rm -f ./android/main.hbc",
          "rm -f ../zapp-platform-android/app/build/outputs/apk/tvGoogle/release/app-tv-google-release.apk",
          '/bin/bash -c "$(curl -fsSL https://applicaster-dev-setup.vercel.app/setup/androidtv/patch-package-json.sh)"',
          "yarn build:ts && yarn build:android && yarn build:hermes:android",
          "cp ./android/main.hbc ../zapp-platform-android/app/src/tvGoogle/assets",
          "cd ${HOME}/projects/applicaster/androidtv/zapp-platform-android",
          '/bin/bash -c "$(curl -fsSL https://applicaster-dev-setup.vercel.app/setup/androidtv/patch-release-signing-debug.sh)"',
          "./gradlew assembleRelease",
          "adb disconnect 192.168.88.121 2>/dev/null || true && adb connect 192.168.88.121 && adb -s 192.168.88.121:5555 install -r ./app/build/outputs/apk/tvGoogle/release/app-tv-google-release.apk",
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
          "cd ${HOME}/projects/applicaster/androidtv/QuickBrick",
          "git reset --hard HEAD && git clean -xfd",
          "nvm use 24",
          "yarn && yarn zapplicaster prepare -a <APP_ID>",
          '/bin/bash -c "$(curl -fsSL https://applicaster-dev-setup.vercel.app/setup/androidtv/setup.sh)"',
          "yarn start",
        ],
      },
      {
        name: "Native setup",
        commands: [
          "cd ${HOME}/projects/applicaster/androidtv/zapp-platform-android",
          "git reset --hard HEAD && git clean -xfd",
          "git checkout master",
          "git pull",
          "nvm use 24",
          "rvm use 2.7.8-perf && bundle update --bundler && bundle exec rake prepare_workspace VERSION=<APP_ID>",
        ],
      },
      {
        name: "Deploy to emulator",
        commands: [
          "cd ${HOME}/projects/applicaster/androidtv/zapp-platform-android",
          'DEVICE=$(adb devices | awk \'NR>1 && $1 ~ /^emulator-/ && $2 == "device" {print $1; exit}\') && adb -s "$DEVICE" reverse tcp:8081 tcp:8081 && ANDROID_SERIAL="$DEVICE" ./gradlew installTvGoogleDebug -PREACT_NATIVE_PACKAGER_ROOT=localhost:8081',
        ],
      },
      {
        name: "Build release and deploy to device",
        commands: [
          "cd ${HOME}/projects/applicaster/androidtv/QuickBrick",
          "rm -f ./android/main.hbc",
          "rm -f ../zapp-platform-android/app/build/outputs/apk/tvGoogle/release/app-tv-google-release.apk",
          '/bin/bash -c "$(curl -fsSL https://applicaster-dev-setup.vercel.app/setup/androidtv/patch-package-json.sh)"',
          "yarn build:ts && yarn build:android && yarn build:hermes:android",
          "cp ./android/main.hbc ../zapp-platform-android/app/src/tvGoogle/assets",
          "cd ${HOME}/projects/applicaster/androidtv/zapp-platform-android",
          '/bin/bash -c "$(curl -fsSL https://applicaster-dev-setup.vercel.app/setup/androidtv/patch-release-signing-debug.sh)"',
          "./gradlew assembleRelease",
          "adb disconnect 192.168.88.121 2>/dev/null || true && adb connect 192.168.88.121 && adb -s 192.168.88.121:5555 install -r ./app/build/outputs/apk/tvGoogle/release/app-tv-google-release.apk",
        ],
      },
    ],
  },
};
