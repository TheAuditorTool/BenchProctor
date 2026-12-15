#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

assign_vouchers() {
  user_input="$(jq -r '.variables.input // empty' 2>/dev/null)"
  _trimmed="${user_input#"${user_input%%[![:space:]]*}"}"
  case "$_trimmed" in
    "{"*) data="${_trimmed%"${_trimmed##*[![:space:]]}"}";;
    *) data="${user_input}";;
  esac
  _bool_re='^(true|false|1|0)$'
  if [[ ! "$data" =~ $_bool_re ]]; then echo "invalid bool" >&2; exit 1; fi
  parsed_bool="$data"
  printf '%s\n' "Action: $parsed_bool" >> /var/app/data/actions.log
}

assign_vouchers "$@"
