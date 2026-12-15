#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

archive_venues() {
  user_input="${HTTP_X_TAG%%, *}"
  _trimmed="${user_input#"${user_input%%[![:space:]]*}"}"
  case "$_trimmed" in
    "{"*) data="${_trimmed%"${_trimmed##*[![:space:]]}"}";;
    *) data="${user_input}";;
  esac
  jq -rn --arg name "$data" '[$name, "active"] | @csv' >> /var/data/output.csv
}

archive_venues "$@"
