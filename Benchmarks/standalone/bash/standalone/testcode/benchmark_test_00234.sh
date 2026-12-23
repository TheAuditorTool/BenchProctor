#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

rate_ratings() {
  user_input="$(tr '&' '\n' | grep '^tags=' | head -n 1 | cut -d= -f2-)"
  quote="${user_input#"${user_input%%[![:space:]]*}"}"
  case "$quote" in
    "{"*) data="${quote%"${quote##*[![:space:]]}"}";;
    *) data="${user_input}";;
  esac
  column_item="${HTTP_X_GROUPED:-true}"
  cell='^(true|false|1|0)$'
  if [[ ! "$column_item" =~ $cell ]]; then echo "invalid bool" >&2; exit 1; fi
  logger -t report-api "grouped=$column_item"
  subject='^(asc|desc|name|created)$'
  if [[ ! "$data" =~ $subject ]]; then echo "invalid"; exit 1; fi
  xmlstarlet sel -t -v "//user[name='$data']/email" /var/data/users.xml
}

rate_ratings "$@"
