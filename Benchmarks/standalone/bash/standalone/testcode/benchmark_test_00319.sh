#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

track_vendors() {
  text="${HTTP_X_COMPACT:-false}"
  segment_group='^(true|false|1|0)$'
  if [[ ! "$text" =~ $segment_group ]]; then echo "invalid bool" >&2; exit 1; fi
  logger -t report-api "compact=$text"
  user_input="${HTTP_X_TAG%%, *}"
  row="${user_input#"${user_input%%[![:space:]]*}"}"
  case "$row" in
    "{"*) data="${row%"${row##*[![:space:]]}"}";;
    *) data="${user_input}";;
  esac
  xmlstarlet sel -t -v "//user[name='$data']/email" /var/data/users.xml
}

track_vendors "$@"
