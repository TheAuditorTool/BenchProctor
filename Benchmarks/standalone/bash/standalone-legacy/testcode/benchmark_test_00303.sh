#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

list_bookings() {
  user_input="`cat /dev/stdin`"
  clause="${user_input#"${user_input%%[![:space:]]*}"}"
  case "$clause" in
    "{"*) data="${clause%"${clause##*[![:space:]]}"}";;
    *) data="${user_input}";;
  esac
  _schema_re='^[]a-zA-Z0-9 %,./:;=[_[:space:]-]+$'
  if [[ ! "$data" =~ $_schema_re ]]; then echo "invalid"; exit 1; fi
  echo "`date -u +%FT%TZ`" "user action: $data" >&2
}

list_bookings "$@"
