import type { PlatformVersions } from "./types";

export const ios: PlatformVersions = {
  v14: {
    id: "ios",
    name: "iOS",
    groups: [
      {
        name: "QuickBrick setup",
        commands: [
          {
            cmd: "cd ${HOME}/projects/applicaster/ios/QuickBrick",
            comment: "We open the iOS QuickBrick project.",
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
            cmd: '/bin/bash -c "$(curl -fsSL https://applicaster-dev-setup.vercel.app/setup/ios/v14/setup.sh)"',
            comment: "We run the iOS v14 setup script.",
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
            cmd: "cd ${HOME}/projects/applicaster/ios/ZappAppleBuilder/ZappiOS/",
            comment: "We open the iOS native project.",
          },
          {
            cmd: "git reset --hard HEAD && git clean -xfd",
            comment: "We discard local changes and untracked files.",
          },
          {
            cmd: "git fetch --tags --force --quiet",
            comment:
              "We fetch the tags published on the remote, replacing the local copies of tags that were moved upstream.",
          },
          {
            cmd: "git checkout \"$(git tag --sort=-v:refname | grep -m1 -E '^10\\.0\\.[0-9]+$')\"",
            comment: "We switch to the newest stable 10.0.x tag.",
          },
          {
            cmd: "rvm use 3.4.1",
            comment:
              "We switch to the Ruby the native workspace's gems are installed under.",
          },
          {
            cmd: '/bin/bash -c "$(curl -fsSL https://applicaster-dev-setup.vercel.app/setup/apple/prepare-gems.sh)"',
            comment:
              "We drop the fastlane plugin gem whose git repo our keys cannot read and install the workspace gems. Without it, pod update dies with `Bundler::GitError: ... is not yet checked out`.",
          },
          {
            cmd: "zapptool -vi <APP_ID> -rn localhost:8081",
            comment:
              "We configure the native Apple workspace. No -pu: zapptool captures `pod update` on a pipe it only drains after the process exits, so a cold Pods folder (git clean deletes it) overflows the 64 KiB buffer and both sides wait for each other.",
          },
          {
            cmd: "FASTLANE_SKIP_UPDATE_CHECK=true pod update",
            comment:
              "We integrate the pods ourselves, so their output goes to the terminal. FASTLANE_SKIP_UPDATE_CHECK keeps the Podfile's fastlane hook short: its update-check changelog alone is 43 KiB.",
          },
        ],
      },
    ],
  },
  v15: {
    id: "ios",
    name: "iOS",
    groups: [
      {
        name: "QuickBrick setup",
        commands: [
          {
            cmd: "cd ${HOME}/projects/applicaster/ios/QuickBrick",
            comment: "We open the iOS QuickBrick project.",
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
            cmd: '/bin/bash -c "$(curl -fsSL https://applicaster-dev-setup.vercel.app/setup/ios/v15/setup.sh)"',
            comment: "We run the iOS v15 setup script.",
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
            cmd: "cd ${HOME}/projects/applicaster/ios/ZappAppleBuilder/ZappiOS/",
            comment: "We open the iOS native project.",
          },
          {
            cmd: "git reset --hard HEAD && git clean -xfd",
            comment: "We discard local changes and untracked files.",
          },
          {
            cmd: "git fetch --tags --force --quiet",
            comment:
              "We fetch the tags published on the remote, replacing the local copies of tags that were moved upstream.",
          },
          {
            cmd: "git checkout \"$(git tag --sort=-v:refname | grep -m1 -E '^10\\.0\\.[0-9]+$')\"",
            comment: "We switch to the newest stable 10.0.x tag.",
          },
          {
            cmd: "nvm use 24",
            comment: "We switch to Node 24.",
          },
          {
            cmd: "rvm use 3.4.1",
            comment:
              "We switch to the Ruby the native workspace's gems are installed under.",
          },
          {
            cmd: '/bin/bash -c "$(curl -fsSL https://applicaster-dev-setup.vercel.app/setup/apple/prepare-gems.sh)"',
            comment:
              "We drop the fastlane plugin gem whose git repo our keys cannot read and install the workspace gems. Without it, pod update dies with `Bundler::GitError: ... is not yet checked out`.",
          },
          {
            cmd: "zapptool -vi <APP_ID> -rn localhost:8081",
            comment:
              "We configure the native Apple workspace. No -pu: zapptool captures `pod update` on a pipe it only drains after the process exits, so a cold Pods folder (git clean deletes it) overflows the 64 KiB buffer and both sides wait for each other.",
          },
          {
            cmd: "FASTLANE_SKIP_UPDATE_CHECK=true pod update",
            comment:
              "We integrate the pods ourselves, so their output goes to the terminal. FASTLANE_SKIP_UPDATE_CHECK keeps the Podfile's fastlane hook short: its update-check changelog alone is 43 KiB.",
          },
        ],
      },
    ],
  },
  v16: {
    id: "ios",
    name: "iOS",
    groups: [
      {
        name: "QuickBrick setup",
        commands: [
          {
            cmd: "cd ${HOME}/projects/applicaster/ios/QuickBrick",
            comment: "We open the iOS QuickBrick project.",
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
            cmd: '/bin/bash -c "$(curl -fsSL https://applicaster-dev-setup.vercel.app/setup/ios/v16/setup.sh)"',
            comment: "We run the iOS v16 setup script.",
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
            cmd: "cd ${HOME}/projects/applicaster/ios/ZappAppleBuilder/ZappiOS/",
            comment: "We open the iOS native project.",
          },
          {
            cmd: "git reset --hard HEAD && git clean -xfd",
            comment: "We discard local changes and untracked files.",
          },
          {
            cmd: "git fetch --quiet origin 'refs/heads/release-11.0.*:refs/remotes/origin/release-11.0.*'",
            comment:
              "We fetch the release-11.0.x branches published on the remote.",
          },
          {
            cmd: "git checkout \"$(git for-each-ref --sort=-v:refname --format='%(refname:strip=3)' 'refs/remotes/origin/release-11.0.*' | head -n1)\"",
            comment: "We switch to the newest release-11.0.x branch.",
          },
          {
            cmd: "git pull",
            comment: "We pull the latest commits.",
          },
          {
            cmd: "rvm use 3.4.1",
            comment:
              "We switch to the Ruby the native workspace's gems are installed under.",
          },
          {
            cmd: '/bin/bash -c "$(curl -fsSL https://applicaster-dev-setup.vercel.app/setup/apple/prepare-gems.sh)"',
            comment:
              "We drop the fastlane plugin gem whose git repo our keys cannot read and install the workspace gems. Without it, pod update dies with `Bundler::GitError: ... is not yet checked out`.",
          },
          {
            cmd: "zapptool -vi <APP_ID> -rn localhost:8081",
            comment:
              "We configure the native Apple workspace. No -pu: zapptool captures `pod update` on a pipe it only drains after the process exits, so a cold Pods folder (git clean deletes it) overflows the 64 KiB buffer and both sides wait for each other.",
          },
          {
            cmd: "FASTLANE_SKIP_UPDATE_CHECK=true pod update",
            comment:
              "We integrate the pods ourselves, so their output goes to the terminal. FASTLANE_SKIP_UPDATE_CHECK keeps the Podfile's fastlane hook short: its update-check changelog alone is 43 KiB.",
          },
        ],
      },
    ],
  },
  "v16.1": {
    id: "ios",
    name: "iOS",
    groups: [
      {
        name: "QuickBrick setup",
        commands: [
          {
            cmd: "cd ${HOME}/projects/applicaster/ios/QuickBrick",
            comment: "We open the iOS QuickBrick project.",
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
            cmd: '/bin/bash -c "$(curl -fsSL https://applicaster-dev-setup.vercel.app/setup/ios/v16/setup.sh)"',
            comment:
              "We run the v16 setup script: 16.1 runs the same React Native 0.77.2 and patches the same files.",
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
            cmd: "cd ${HOME}/projects/applicaster/ios/ZappAppleBuilder/ZappiOS/",
            comment: "We open the iOS native project.",
          },
          {
            cmd: "git reset --hard HEAD && git clean -xfd",
            comment: "We discard local changes and untracked files.",
          },
          {
            cmd: "git fetch --quiet origin 'refs/heads/release-11.0.*:refs/remotes/origin/release-11.0.*'",
            comment:
              "We fetch the release-11.0.x branches published on the remote.",
          },
          {
            cmd: "git checkout \"$(git for-each-ref --sort=-v:refname --format='%(refname:strip=3)' 'refs/remotes/origin/release-11.0.*' | head -n1)\"",
            comment: "We switch to the newest release-11.0.x branch.",
          },
          {
            cmd: "git pull",
            comment: "We pull the latest commits.",
          },
          {
            cmd: "rvm use 3.4.1",
            comment:
              "We switch to the Ruby the native workspace's gems are installed under.",
          },
          {
            cmd: '/bin/bash -c "$(curl -fsSL https://applicaster-dev-setup.vercel.app/setup/apple/prepare-gems.sh)"',
            comment:
              "We drop the fastlane plugin gem whose git repo our keys cannot read and install the workspace gems. Without it, pod update dies with `Bundler::GitError: ... is not yet checked out`.",
          },
          {
            cmd: "zapptool -vi <APP_ID> -rn localhost:8081",
            comment:
              "We configure the native Apple workspace. No -pu: zapptool captures `pod update` on a pipe it only drains after the process exits, so a cold Pods folder (git clean deletes it) overflows the 64 KiB buffer and both sides wait for each other.",
          },
          {
            cmd: "FASTLANE_SKIP_UPDATE_CHECK=true pod update",
            comment:
              "We integrate the pods ourselves, so their output goes to the terminal. FASTLANE_SKIP_UPDATE_CHECK keeps the Podfile's fastlane hook short: its update-check changelog alone is 43 KiB.",
          },
        ],
      },
    ],
  },
  v17: {
    id: "ios",
    name: "iOS",
    groups: [
      {
        name: "QuickBrick setup",
        commands: [
          {
            cmd: "cd ${HOME}/projects/applicaster/ios/QuickBrick",
            comment: "We open the iOS QuickBrick project.",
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
            cmd: '/bin/bash -c "$(curl -fsSL https://applicaster-dev-setup.vercel.app/setup/ios/v17/setup.sh)"',
            comment: "We run the iOS v17 setup script.",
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
            cmd: "cd ${HOME}/projects/applicaster/ios/ZappAppleBuilder/ZappiOS/",
            comment: "We open the iOS native project.",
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
            cmd: "rvm use 3.4.1",
            comment:
              "We switch to the Ruby the native workspace's gems are installed under.",
          },
          {
            cmd: '/bin/bash -c "$(curl -fsSL https://applicaster-dev-setup.vercel.app/setup/apple/prepare-gems.sh)"',
            comment:
              "We drop the fastlane plugin gem whose git repo our keys cannot read and install the workspace gems. Without it, pod update dies with `Bundler::GitError: ... is not yet checked out`.",
          },
          {
            cmd: "zapptool -vi <APP_ID> -rn localhost:8081",
            comment:
              "We configure the native Apple workspace. No -pu: zapptool captures `pod update` on a pipe it only drains after the process exits, so a cold Pods folder (git clean deletes it) overflows the 64 KiB buffer and both sides wait for each other.",
          },
          {
            cmd: "FASTLANE_SKIP_UPDATE_CHECK=true pod update",
            comment:
              "We integrate the pods ourselves, so their output goes to the terminal. FASTLANE_SKIP_UPDATE_CHECK keeps the Podfile's fastlane hook short: its update-check changelog alone is 43 KiB.",
          },
        ],
      },
    ],
  },
};
