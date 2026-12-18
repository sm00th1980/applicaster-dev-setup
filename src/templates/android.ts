import type { PlatformVersions } from "./types";

export const android: PlatformVersions = {
  v14: {
    id: "android",
    name: "Android",
    groups: [
      {
        name: "QuickBrick setup",
        commands: [
          {
            cmd: "cd ${HOME}/projects/applicaster/android/QuickBrick",
            comment: "We open the Android QuickBrick project.",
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
            cmd: '/bin/bash -c "$(curl -fsSL https://applicaster-dev-setup.vercel.app/setup/android/setup.sh)"',
            comment: "We run the Android setup script.",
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
            cmd: "cd ${HOME}/projects/applicaster/android/zapp-platform-android",
            comment: "We open the Android native project.",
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
            cmd: "cd ${HOME}/projects/applicaster/android/zapp-platform-android",
            comment: "We open the Android native project.",
          },
          {
            cmd: 'DEVICE=$(adb devices | awk \'NR>1 && $1 ~ /^emulator-/ && $2 == "device" {print $1; exit}\') && adb -s "$DEVICE" reverse tcp:8081 tcp:8081 && ANDROID_SERIAL="$DEVICE" ./gradlew installMobileGoogleDebug -PREACT_NATIVE_PACKAGER_ROOT=localhost:8081',
            comment: "We install the debug build on the running emulator.",
          },
        ],
      },
      {
        name: "Deploy to attached device",
        commands: [
          {
            cmd: "cd ${HOME}/projects/applicaster/android/zapp-platform-android",
            comment: "We open the Android native project.",
          },
          {
            cmd: "adb reverse tcp:8081 tcp:8081 && ./gradlew installMobileGoogleDebug -PREACT_NATIVE_PACKAGER_ROOT=192.168.88.141:8081",
            comment: "We install the debug build on the attached device.",
          },
        ],
      },
    ],
  },
  v15: {
    id: "android",
    name: "Android",
    groups: [
      {
        name: "QuickBrick setup",
        commands: [
          {
            cmd: "cd ${HOME}/projects/applicaster/android/QuickBrick",
            comment: "We open the Android QuickBrick project.",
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
            cmd: '/bin/bash -c "$(curl -fsSL https://applicaster-dev-setup.vercel.app/setup/android/setup.sh)"',
            comment: "We run the Android setup script.",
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
            cmd: "cd ${HOME}/projects/applicaster/android/zapp-platform-android",
            comment: "We open the Android native project.",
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
            cmd: "cd ${HOME}/projects/applicaster/android/zapp-platform-android",
            comment: "We open the Android native project.",
          },
          {
            cmd: 'DEVICE=$(adb devices | awk \'NR>1 && $1 ~ /^emulator-/ && $2 == "device" {print $1; exit}\') && adb -s "$DEVICE" reverse tcp:8081 tcp:8081 && ANDROID_SERIAL="$DEVICE" ./gradlew installMobileGoogleDebug -PREACT_NATIVE_PACKAGER_ROOT=localhost:8081',
            comment: "We install the debug build on the running emulator.",
          },
        ],
      },
      {
        name: "Deploy to attached device",
        commands: [
          {
            cmd: "cd ${HOME}/projects/applicaster/android/zapp-platform-android",
            comment: "We open the Android native project.",
          },
          {
            cmd: "adb reverse tcp:8081 tcp:8081 && ./gradlew installMobileGoogleDebug -PREACT_NATIVE_PACKAGER_ROOT=192.168.88.141:8081",
            comment: "We install the debug build on the attached device.",
          },
        ],
      },
    ],
  },
  v16: {
    id: "android",
    name: "Android",
    groups: [
      {
        name: "QuickBrick setup",
        commands: [
          {
            cmd: "cd ${HOME}/projects/applicaster/android/QuickBrick",
            comment: "We open the Android QuickBrick project.",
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
            cmd: '/bin/bash -c "$(curl -fsSL https://applicaster-dev-setup.vercel.app/setup/android/setup.sh)"',
            comment: "We run the Android setup script.",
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
            cmd: "cd ${HOME}/projects/applicaster/android/zapp-platform-android",
            comment: "We open the Android native project.",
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
            cmd: "cd ${HOME}/projects/applicaster/android/zapp-platform-android",
            comment: "We open the Android native project.",
          },
          {
            cmd: 'DEVICE=$(adb devices | awk \'NR>1 && $1 ~ /^emulator-/ && $2 == "device" {print $1; exit}\') && adb -s "$DEVICE" reverse tcp:8081 tcp:8081 && ANDROID_SERIAL="$DEVICE" ./gradlew installMobileGoogleDebug -PREACT_NATIVE_PACKAGER_ROOT=localhost:8081',
            comment: "We install the debug build on the running emulator.",
          },
        ],
      },
      {
        name: "Deploy to attached device",
        commands: [
          {
            cmd: "cd ${HOME}/projects/applicaster/android/zapp-platform-android",
            comment: "We open the Android native project.",
          },
          {
            cmd: "adb reverse tcp:8081 tcp:8081 && ./gradlew installMobileGoogleDebug -PREACT_NATIVE_PACKAGER_ROOT=192.168.88.141:8081",
            comment: "We install the debug build on the attached device.",
          },
        ],
      },
    ],
  },
  "v16.1": {
    id: "android",
    name: "Android",
    groups: [
      {
        name: "QuickBrick setup",
        commands: [
          {
            cmd: "cd ${HOME}/projects/applicaster/android/QuickBrick",
            comment: "We open the Android QuickBrick project.",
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
            cmd: '/bin/bash -c "$(curl -fsSL https://applicaster-dev-setup.vercel.app/setup/android/setup.sh)"',
            comment: "We run the Android setup script.",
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
            cmd: "cd ${HOME}/projects/applicaster/android/zapp-platform-android",
            comment: "We open the Android native project.",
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
            cmd: "cd ${HOME}/projects/applicaster/android/zapp-platform-android",
            comment: "We open the Android native project.",
          },
          {
            cmd: 'DEVICE=$(adb devices | awk \'NR>1 && $1 ~ /^emulator-/ && $2 == "device" {print $1; exit}\') && adb -s "$DEVICE" reverse tcp:8081 tcp:8081 && ANDROID_SERIAL="$DEVICE" ./gradlew installMobileGoogleDebug -PREACT_NATIVE_PACKAGER_ROOT=localhost:8081',
            comment: "We install the debug build on the running emulator.",
          },
        ],
      },
      {
        name: "Deploy to attached device",
        commands: [
          {
            cmd: "cd ${HOME}/projects/applicaster/android/zapp-platform-android",
            comment: "We open the Android native project.",
          },
          {
            cmd: "adb reverse tcp:8081 tcp:8081 && ./gradlew installMobileGoogleDebug -PREACT_NATIVE_PACKAGER_ROOT=192.168.88.141:8081",
            comment: "We install the debug build on the attached device.",
          },
        ],
      },
    ],
  },
  v17: {
    id: "android",
    name: "Android",
    groups: [
      {
        name: "QuickBrick setup",
        commands: [
          {
            cmd: "cd ${HOME}/projects/applicaster/android/QuickBrick",
            comment: "We open the Android QuickBrick project.",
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
            cmd: '/bin/bash -c "$(curl -fsSL https://applicaster-dev-setup.vercel.app/setup/android/setup.sh)"',
            comment: "We run the Android setup script.",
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
            cmd: "cd ${HOME}/projects/applicaster/android/zapp-platform-android",
            comment: "We open the Android native project.",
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
            cmd: "cd ${HOME}/projects/applicaster/android/zapp-platform-android",
            comment: "We open the Android native project.",
          },
          {
            cmd: 'DEVICE=$(adb devices | awk \'NR>1 && $1 ~ /^emulator-/ && $2 == "device" {print $1; exit}\') && adb -s "$DEVICE" reverse tcp:8081 tcp:8081 && ANDROID_SERIAL="$DEVICE" ./gradlew installMobileGoogleDebug -PREACT_NATIVE_PACKAGER_ROOT=localhost:8081',
            comment: "We install the debug build on the running emulator.",
          },
        ],
      },
      {
        name: "Deploy to attached device",
        commands: [
          {
            cmd: "cd ${HOME}/projects/applicaster/android/zapp-platform-android",
            comment: "We open the Android native project.",
          },
          {
            cmd: "adb reverse tcp:8081 tcp:8081 && ./gradlew installMobileGoogleDebug -PREACT_NATIVE_PACKAGER_ROOT=192.168.88.141:8081",
            comment: "We install the debug build on the attached device.",
          },
        ],
      },
    ],
  },
};
