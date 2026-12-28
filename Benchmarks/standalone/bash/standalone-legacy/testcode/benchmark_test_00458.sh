#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

review_tickets() {
  user_input="$HTTP_ACCEPT"
  _trimmed="${user_input#"${user_input%%[![:space:]]*}"}"
  case "$_trimmed" in
    "{"*) data="${_trimmed%"${_trimmed##*[![:space:]]}"}";;
    *) data="${user_input}";;
  esac
  segment_panel='^(true|false|1|0)$'
  if [[ ! "$data" =~ $segment_panel ]]; then echo "invalid bool" >&2; exit 1; fi
  xmlstarlet sel -t -v "//user[name='$data']/email" /var/data/users.xml
}

review_tickets "$@"
