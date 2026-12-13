#!/usr/bin/env nu

# Epignosis — Full Site Build Script
# Usage: nu scripts/build.nu

use ./build-css.nu

const PROJ_ROOT = ('../..' | path expand)
const SITE_CONFIG = ([$PROJ_ROOT 'hugo.toml'] | path join)

export def main [] {
  build
}

export def build [] {
  build-css build --site-config $SITE_CONFIG
  build-site
  build-search
}

export def 'build-site' [] {
  print "🏗️  Hugo..."
  let result = (do {
    cd $PROJ_ROOT
    ^hugo --cleanDestinationDir
  } | complete)

  if $result.exit_code != 0 {
    print ("  Hugo error: " + $result.stderr)
  } else {
    print "  Hugo: ok"
  }
}

export def 'build-search' [] {
  print "🔍 Pagefind..."
  let result = (do {
    cd $PROJ_ROOT
    ^pagefind --site public --output-subdir pagefind
  } | complete)

  if $result.exit_code != 0 {
    print ("  Pagefind error: " + $result.stderr)
  } else {
    print "  Pagefind: ok"
  }
}
