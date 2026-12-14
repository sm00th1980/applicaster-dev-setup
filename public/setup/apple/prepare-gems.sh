#!/usr/bin/env bash
set -euo pipefail

# ZappAppleBuilder's Gemfile pins one fastlane plugin from a git repository our
# GitHub keys cannot read:
#
#   fastlane/Pluginfile
#     gem 'fastlane-plugin-get_latest_app_version_info',
#         git: 'git@github.com:applicaster/fastlane-plugin-get-latest-app-version-info.git', tag: '1.2.0'
#
# Nothing calls it any more - its only caller was BaseHelper#get_appstoreconnect_latest_version,
# which no lane reaches - but bundler still insists on materialising it. Every ruby
# process that boots under bundler/setup inside the native workspace then dies:
#
#   Bundler::GitError: git@github.com:applicaster/fastlane-plugin-get-latest-app-version-info.git
#     (at 1.2.0@efe19b3) is not yet checked out. Run `bundle install` first.
#
# `pod` is an rvm binstub, so that is exactly what kills `pod update` at the end of
# `zapptool -pu`: the child `bundle exec` calls pod update makes crash before pod runs.
#
# Run this from the native project folder (ZappiOS / ZappTvOS), after `rvm use 3.4.1`.
# It drops the plugin from the Gemfile of the ZappAppleBuilder checkout that owns the
# folder, re-resolves Gemfile.lock, installs the gems and pins the openssl gem build to
# Homebrew's openssl@3 (it does not compile against Homebrew's openssl@4: ENGINE_* is
# gone there). Idempotent - once the plugin is removed upstream it only checks the gems.

PLUGIN='fastlane-plugin-get_latest_app_version_info'

if ! command -v bundle >/dev/null 2>&1; then
  echo "Error: bundler is not on PATH - run 'rvm use 3.4.1' first." >&2
  exit 1
fi

# The Gemfile lives above the native folder: ZappAppleBuilder/Gemfile, with ZappiOS
# (or ZappTvOS) as a subfolder of that same checkout.
find_gem_root() {
  dir="$PWD"
  while [ "$dir" != "/" ]; do
    if [ -f "$dir/Gemfile" ]; then
      printf '%s\n' "$dir"
      return 0
    fi
    dir="$(dirname "$dir")"
  done
  return 1
}

GEM_ROOT="$(find_gem_root)" || {
  echo "Error: no Gemfile found in $PWD or above - run this from the native project folder." >&2
  exit 1
}

echo "Native gems root: $GEM_ROOT"

# macOS sed needs '' after -i, GNU sed does not.
if sed --version >/dev/null 2>&1; then
  SED_INPLACE=(sed -i)
else
  SED_INPLACE=(sed -i '')
fi

PLUGINFILE="$GEM_ROOT/fastlane/Pluginfile"
if [ -f "$PLUGINFILE" ] && grep -q "$PLUGIN" "$PLUGINFILE"; then
  "${SED_INPLACE[@]}" "/$PLUGIN/d" "$PLUGINFILE"
  echo "Removed $PLUGIN from fastlane/Pluginfile"
fi

# The dead caller, so bundler never gets asked for the plugin again.
HELPER_RB="$GEM_ROOT/fastlane/Base/Helpers/BaseHelper.rb"
if [ -f "$HELPER_RB" ] && grep -q "def get_appstoreconnect_latest_version" "$HELPER_RB"; then
  ruby -e '
    path = ARGV[0]
    src = File.read(path)
    dead = src[/^  def get_appstoreconnect_latest_version\b.*?\n  end\n\n/m]
    if dead
      File.write(path, src.sub(dead, ""))
      puts "Removed get_appstoreconnect_latest_version from #{path}"
    end
  ' "$HELPER_RB"
fi

cd "$GEM_ROOT"

# The openssl gem only builds against OpenSSL 3; Homebrew's default openssl@4 breaks it.
if command -v brew >/dev/null 2>&1 && [ -z "${BUNDLE_BUILD__OPENSSL:-}" ]; then
  OPENSSL3="$(brew --prefix openssl@3 2>/dev/null || true)"
  if [ -n "$OPENSSL3" ] && [ -d "$OPENSSL3" ]; then
    bundle config set --local build.openssl "--with-ssl-dir=$OPENSSL3"
    echo "Building the openssl gem against $OPENSSL3"
  fi
fi

if bundle check; then
  echo "Ruby gems are already installed"
else
  bundle install --jobs 8 --retry 3
fi

if grep -q "$PLUGIN" Gemfile.lock; then
  echo "Error: Gemfile.lock still references $PLUGIN - run 'bundle install' in $GEM_ROOT." >&2
  exit 1
fi

echo "✅ $PLUGIN is out of the Gemfile and Gemfile.lock"
