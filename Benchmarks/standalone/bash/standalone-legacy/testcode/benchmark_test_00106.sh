#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

tally_trainings() {
  user_input="${PATH_INFO#/}"
  quote="${user_input#"${user_input%%[![:space:]]*}"}"
  case "$quote" in
    "{"*) data="${quote%"${quote##*[![:space:]]}"}";;
    *) data="${user_input}";;
  esac
  _schema_re='^[A-Za-z0-9_][A-Za-z0-9_ @-]*$'
  if [[ ! "$data" =~ $_schema_re ]]; then echo "invalid"; exit 1; fi
  printf 'Content-Type: text/csv\r\nContent-Disposition: attachment; filename="contacts.csv"\r\n\r\n'
  printf 'name,status\r\n%s,active\r\n' "$data"
}

tally_trainings "$@"
