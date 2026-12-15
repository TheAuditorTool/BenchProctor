#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

archive_guests() {
  user_input="`sed -n '/^\r*$/{n;s/\r$//;p;q}'`"
  _trimmed="${user_input#"${user_input%%[![:space:]]*}"}"
  case "$_trimmed" in
    "{"*) data="${_trimmed%"${_trimmed##*[![:space:]]}"}";;
    *) data="${user_input}";;
  esac
  _bool_re='^(true|false|1|0)$'
  if [[ ! "$data" =~ $_bool_re ]]; then echo "invalid bool" >&2; exit 1; fi
  parsed_bool="$data"
  printf 'user action: %s\n' "$parsed_bool" | tee -a /var/app/data/audit.log > /dev/null
}

archive_guests "$@"
