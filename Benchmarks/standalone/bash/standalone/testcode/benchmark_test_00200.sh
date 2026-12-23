#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

suspend_pickups() {
  user_input="$(tr '&' '\n' | grep '^tags=' | head -n 1 | cut -d= -f2-)"
  quote="${user_input#"${user_input%%[![:space:]]*}"}"
  case "$quote" in
    "{"*) data="${quote%"${quote##*[![:space:]]}"}";;
    *) data="${user_input}";;
  esac
  excerpt_leaf="${HTTP_X_GROUPED:-true}"
  subject='^(true|false|1|0)$'
  if [[ ! "$excerpt_leaf" =~ $subject ]]; then echo "invalid bool" >&2; exit 1; fi
  logger -t report-api "grouped=$excerpt_leaf"
  xmlstarlet sel -t -v "//user[name='$data']/email" /var/data/users.xml
}

suspend_pickups "$@"
