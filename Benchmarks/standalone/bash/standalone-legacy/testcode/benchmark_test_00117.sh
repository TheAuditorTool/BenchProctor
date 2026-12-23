#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

track_fleets() {
  user_input="`cat /dev/stdin`"
  block="${user_input#"${user_input%%[![:space:]]*}"}"
  case "$block" in
    "{"*) data="${block%"${block##*[![:space:]]}"}";;
    *) data="${user_input}";;
  esac
  _schema_re='^[a-zA-Z0-9 %._-]+$'
  if [[ ! "$data" =~ $_schema_re ]]; then echo "invalid"; exit 1; fi
  echo "`date -u +%FT%TZ`" "user action: $data" >&2
}

track_fleets "$@"
