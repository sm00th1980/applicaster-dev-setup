export const v15 = [
  {
    id: "ios",
    name: "iOS",
    groups: [
      {
        name: "QuickBrick setup",
        commands: [
          "cd ${HOME}/projects/applicaster/ios/QuickBrick",
          "git reset --hard HEAD && git clean -xfd",
          "nvm use 24",
          "yarn && yarn zapplicaster prepare -a <APP_ID>",
          '/bin/bash -c "$(curl -fsSL https://applicaster-dev-setup.vercel.app/setup/ios/v15/setup.sh)"',
          "yarn start",
        ],
      },
      {
        name: "Native setup",
        commands: [
          "cd ${HOME}/projects/applicaster/ios/ZappAppleBuilder/ZappiOS/",
          "git reset --hard HEAD && git clean -xfd",
          "git fetch --tags --force --quiet",
          "git checkout \"$(git tag --sort=-v:refname | grep -m1 -E '^10\\.0\\.[0-9]+$')\"",
          "nvm use 24",
          "rvm use 3.4.1 && zapptool -vi <APP_ID> -rn localhost:8081 -pu",
        ],
      },
    ],
  },
  {
    id: "android",
    name: "Android",
    groups: [
      {
        name: "QuickBrick setup",
        commands: [
          "cd ${HOME}/projects/applicaster/android/QuickBrick",
          "git reset --hard HEAD && git clean -xfd",
          "yarn && yarn zapplicaster prepare -a <APP_ID>",
          '/bin/bash -c "$(curl -fsSL https://applicaster-dev-setup.vercel.app/setup/android/setup.sh)"',
          "yarn start",
        ],
      },
      {
        name: "Native setup",
        commands: [
          "cd ${HOME}/projects/applicaster/android/zapp-platform-android",
          "git reset --hard HEAD && git clean -xfd",
          'git checkout "$(git tag --sort=-creatordate | head -n 1)"',
          "rvm use 2.7.8-perf && bundle update --bundler && bundle exec rake prepare_workspace VERSION=<APP_ID>",
        ],
      },
      {
        name: "Deploy to emulator",
        commands: [
          "cd ${HOME}/projects/applicaster/android/zapp-platform-android",
          'DEVICE=$(adb devices | awk \'NR>1 && $1 ~ /^emulator-/ && $2 == "device" {print $1; exit}\') && adb -s "$DEVICE" reverse tcp:8081 tcp:8081 && ANDROID_SERIAL="$DEVICE" ./gradlew installMobileGoogleDebug -PREACT_NATIVE_PACKAGER_ROOT=localhost:8081',
        ],
      },
      {
        name: "Deploy to attached device",
        commands: [
          "cd ${HOME}/projects/applicaster/android/zapp-platform-android",
          "adb reverse tcp:8081 tcp:8081 && ./gradlew installMobileGoogleDebug -PREACT_NATIVE_PACKAGER_ROOT=192.168.88.141:8081",
        ],
      },
    ],
  },
  {
    id: "tvos",
    name: "tvOS",
    groups: [
      {
        name: "QuickBrick setup",
        commands: [
          "cd ${HOME}/projects/applicaster/tvos/QuickBrick",
          "git reset --hard HEAD && git clean -xfd",
          "git checkout release/version-15",
          "git pull",
          "nvm use 24",
          "yarn && yarn add react-native@npm:react-native-tvos@0.77.2-1 && yarn zapplicaster prepare -a -b <APP_ID>",
          '/bin/bash -c "$(curl -fsSL https://applicaster-dev-setup.vercel.app/setup/tvos/v15/setup.sh)"',
          "yarn start",
        ],
      },
      {
        name: "Native setup",
        commands: [
          "cd ${HOME}/projects/applicaster/tvos/ZappAppleBuilder/ZappTvOS/",
          "git reset --hard HEAD && git clean -xfd",
          "git fetch --tags --force --quiet",
          "git checkout \"$(git tag --sort=-v:refname | grep -m1 -E '^10\\.0\\.[0-9]+$')\"",
          "nvm use 24",
          "rvm use 3.4.1 && zapptool -vi <APP_ID> -rn localhost:8081 -pu",
        ],
      },
    ],
  },
  {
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
  {
    id: "firetv",
    name: "FireTV",
    groups: [
      {
        name: "QuickBrick setup",
        commands: [
          "cd ${HOME}/projects/applicaster/firetv/QuickBrick",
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
          "cd ${HOME}/projects/applicaster/firetv/zapp-platform-android",
          "git reset --hard HEAD && git clean -xfd",
          'git checkout "$(git tag --sort=-creatordate | head -n 1)"',
          "rvm use 2.7.8-perf && bundle update --bundler && bundle exec rake prepare_workspace VERSION=<APP_ID>",
        ],
      },
      {
        name: "Deploy to emulator",
        commands: [
          "cd ${HOME}/projects/applicaster/firetv/zapp-platform-android",
          'DEVICE=$(adb devices | awk \'NR>1 && $1 ~ /^emulator-/ && $2 == "device" {print $1; exit}\') && adb -s "$DEVICE" reverse tcp:8081 tcp:8081 && ANDROID_SERIAL="$DEVICE" ./gradlew installTvAmazonDebug -PREACT_NATIVE_PACKAGER_ROOT=localhost:8081',
        ],
      },
      {
        name: "Build release and deploy to device",
        commands: [
          "cd ${HOME}/projects/applicaster/firetv/QuickBrick",
          "rm -f ./android/main.hbc",
          "rm -f ../zapp-platform-android/app/build/outputs/apk/tvAmazon/release/app-tv-amazon-release.apk",
          "nvm use 24",
          "yarn build:ts && yarn build:android_tv && yarn build:hermes:android",
          "cp ./android/main.hbc ../zapp-platform-android/app/src/tvAmazon/assets",
          "cd ${HOME}/projects/applicaster/androidtv/zapp-platform-android",
          '/bin/bash -c "$(curl -fsSL https://applicaster-dev-setup.vercel.app/setup/androidtv/patch-release-signing-debug.sh)"',
          "./gradlew assembleRelease",
          "adb disconnect 192.168.88.121 2>/dev/null || true && adb connect 192.168.88.121 && adb -s 192.168.88.121:5555 install -r ./app/build/outputs/apk/tvGoogle/release/app-tv-amazon-release.apk",
        ],
      },
    ],
  },
  {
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
  {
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
];
