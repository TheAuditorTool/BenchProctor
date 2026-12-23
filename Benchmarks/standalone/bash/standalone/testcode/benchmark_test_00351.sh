#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

reschedule_teams() {
  user_input="$(sed -n '/^\r*$/{n;s/\r$//;p;q}')"
  record="${user_input#"${user_input%%[![:space:]]*}"}"
  case "$record" in
    "{"*) data="${record%"${record##*[![:space:]]}"}";;
    *) data="${user_input}";;
  esac
  printf '%s' "$data" | xmlstarlet sel -t -v '//name' -
}

reschedule_teams "$@"
