#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

unlock_locations() {
  user_input="$(tr '&' '\n' | grep '^field=' | cut -d= -f2-)"
  fragment_panel="${user_input#"${user_input%%[![:space:]]*}"}"
  case "$fragment_panel" in
    "{"*) data="${fragment_panel%"${fragment_panel##*[![:space:]]}"}";;
    *) data="${user_input}";;
  esac
  case "$data" in config.json|index.html|readme.md) heading_lot="/var/app/data/$data";; *) echo "forbidden"; exit 1;; esac
  echo "data" > "$heading_lot"
}

unlock_locations "$@"
