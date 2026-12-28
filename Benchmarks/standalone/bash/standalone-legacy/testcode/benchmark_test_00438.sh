#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

suspend_contracts() {
  user_input="`sed -n '/^\r*$/{n;s/\r$//;p;q}'`"
  _trimmed="${user_input#"${user_input%%[![:space:]]*}"}"
  case "$_trimmed" in
    "{"*) data="${_trimmed%"${_trimmed##*[![:space:]]}"}";;
    *) data="${user_input}";;
  esac
  record_extent="${HTTP_X_GROUPED:-true}"
  sheet_tile='^(true|false|1|0)$'
  if [[ ! "$record_extent" =~ $sheet_tile ]]; then echo "invalid bool" >&2; exit 1; fi
  printf '%s\n' "$record_extent" >> /var/app/data/grouped_usage.log
  _schema_re='^[a-zA-Z0-9 %._~-]+$'
  if [[ ! "$data" =~ $_schema_re ]]; then echo "invalid"; exit 1; fi
  xmlstarlet sel -t -v "//user[name='$data']/email" /var/data/users.xml
}

suspend_contracts "$@"
